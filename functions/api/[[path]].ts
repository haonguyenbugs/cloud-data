import { Hono } from "hono"
import { SendGmail } from "./auth/request-code"

type Env = {
  DB: D1Database
  R2: R2Bucket
  GMAIL_CLIENT_ID: string
  GMAIL_CLIENT_SECRET: string
  GMAIL_REFRESH_TOKEN: string
  GMAIL_FROM: string
}

const App = new Hono<{ Bindings: Env }>()

const TextEncoderInst = new TextEncoder()

const NowMs = () => Date.now()
const NowSec = () => Math.floor(Date.now() / 1000)

const Base64Url = (b: ArrayBuffer) => {
  const u = new Uint8Array(b)
  let s = ""
  for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i])
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

const RandId = (n = 16) => {
  const u = new Uint8Array(n)
  crypto.getRandomValues(u)
  return Base64Url(u.buffer)
}

const ReadCookie = (req: Request, name: string) => {
  const v = req.headers.get("Cookie") || ""
  const parts = v.split(";")
  for (const p of parts) {
    const [k, ...rest] = p.trim().split("=")
    if (k === name) return decodeURIComponent(rest.join("=") || "")
  }
  return ""
}

const SetCookie = (req: Request, name: string, value: string, maxAgeSec: number) => {
  const IsHttps = new URL(req.url).protocol === "https:"
  const attrs = [
    `${name}=${encodeURIComponent(value)}`,
    `Max-Age=${maxAgeSec}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    ...(IsHttps ? ["Secure"] : [])
  ]
  return attrs.join("; ")
}

const ClearCookie = (req: Request, name: string) => {
  const IsHttps = new URL(req.url).protocol === "https:"
  const attrs = [
    `${name}=`,
    "Max-Age=0",
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    ...(IsHttps ? ["Secure"] : [])
  ]
  return attrs.join("; ")
}

const Pb = (s: string) => TextEncoderInst.encode(s)

const Pbkdf2 = async (password: string, saltB64: string) => {
  const SaltBytes = Uint8Array.from(atob(saltB64), c => c.charCodeAt(0))
  const KeyMat = await crypto.subtle.importKey("raw", Pb(password), "PBKDF2", false, ["deriveBits"])
  const Bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: SaltBytes, iterations: 310000 },
    KeyMat,
    256
  )
  return Base64Url(Bits)
}

const Sha256B64Url = async (s: string) => {
  const b = await crypto.subtle.digest("SHA-256", Pb(s))
  return Base64Url(b)
}

const NewSalt = () => {
  const u = new Uint8Array(16)
  crypto.getRandomValues(u)
  let s = ""
  for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i])
  return btoa(s)
}

const Json = (c: any, data: any, code = 200) => c.json(data, code)

const AuthUserId = async (c: any) => {
  const Token = ReadCookie(c.req.raw, "Sid")
  if (!Token) return ""
  const T = NowSec()
  const Row = await c.env.DB
    .prepare("SELECT UserId, ExpiresAt FROM Sessions WHERE Token=? LIMIT 1")
    .bind(Token)
    .first<{ UserId: string; ExpiresAt: number }>()
  if (!Row) return ""
  if (Row.ExpiresAt <= T) {
    await c.env.DB.prepare("DELETE FROM Sessions WHERE Token=?").bind(Token).run()
    return ""
  }
  return Row.UserId || ""
}

const MustAuth = async (c: any, next: any) => {
  const UserId = await AuthUserId(c)
  if (!UserId) return Json(c, { ok: false, error: "Unauthorized", code: "Unauthorized" }, 401)
  c.set("UserId", UserId)
  return next()
}

const RandCode6 = () => ("" + (crypto.getRandomValues(new Uint32Array(1))[0] % 1000000)).padStart(6, "0")

const MailVerifyTpl = (code: string) => {
  const text =
    `Cloud Data verification code: ${code}\n` +
    `Code expires in 10 minutes.\n` +
    `If you did not request this, ignore this email.\n`

  const html =
    `<div style="font-family:ui-sans-serif,system-ui;line-height:1.5">` +
    `<h2 style="margin:0 0 12px">Verify your email</h2>` +
    `<p style="margin:0 0 14px">Your verification code:</p>` +
    `<div style="font-size:28px;font-weight:700;letter-spacing:6px;padding:14px 16px;background:#0b1220;color:#fff;border-radius:12px;display:inline-block">${code}</div>` +
    `<p style="margin:14px 0 0;color:#475569">Expires in 10 minutes.</p>` +
    `</div>`

  return { text, html }
}

App.get("/api/health", c => Json(c, { ok: true }))

App.post("/api/auth/register", async c => {
  const Body = await c.req.json().catch(() => ({}))
  const Email = String(Body.email || "").trim().toLowerCase()
  const Username = String(Body.username || "").trim()
  const Password = String(Body.password || "")
  const PasswordConfirm = String(Body.passwordConfirm || "")

  if (!Email || !Username || Username.length < 3) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)
  if (Password.length < 6 || Password !== PasswordConfirm) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)

  const Exists = await c.env.DB.prepare("SELECT 1 FROM Users WHERE Email=? LIMIT 1").bind(Email).first()
  if (Exists) return Json(c, { ok: false, error: "EmailExists", code: "EmailExists" }, 409)

  const UserId = RandId(18)
  const Salt = NewSalt()
  const PassHash = await Pbkdf2(Password, Salt)
  const T = NowMs()

  const Code = RandCode6()
  const CodeHash = await Sha256B64Url(`${Email}|${Code}`)
  const ExpAt = T + 10 * 60 * 1000

  await c.env.DB
    .prepare("INSERT INTO Users(Id, Email, Username, PassHash, Salt, VerifiedAt, VerifyCodeHash, VerifyExpiresAt, CreatedAt) VALUES(?,?,?,?,?,?,?,?,?)")
    .bind(UserId, Email, Username, PassHash, Salt, null, CodeHash, ExpAt, T)
    .run()

  try {
    const { text, html } = MailVerifyTpl(Code)
    await SendGmail(c.env, Email, "Cloud Data - Verify code", text, html)
  } catch {
    return Json(c, { ok: false, error: "MailFail", code: "MailFail" }, 500)
  }

  return Json(c, { ok: true, needVerify: true })
})

App.post("/api/auth/request-verify", async c => {
  const Body = await c.req.json().catch(() => ({}))
  const Email = String(Body.email || "").trim().toLowerCase()
  if (!Email) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)

  const U = await c.env.DB
    .prepare("SELECT Id, VerifiedAt FROM Users WHERE Email=? LIMIT 1")
    .bind(Email)
    .first<{ Id: string; VerifiedAt: number | null }>()
  if (!U) return Json(c, { ok: true })
  if (U.VerifiedAt) return Json(c, { ok: true })

  const T = NowMs()
  const Code = RandCode6()
  const CodeHash = await Sha256B64Url(`${Email}|${Code}`)
  const ExpAt = T + 10 * 60 * 1000

  await c.env.DB
    .prepare("UPDATE Users SET VerifyCodeHash=?, VerifyExpiresAt=? WHERE Email=? AND VerifiedAt IS NULL")
    .bind(CodeHash, ExpAt, Email)
    .run()

  try {
    const { text, html } = MailVerifyTpl(Code)
    await SendGmail(c.env, Email, "Cloud Data - Verify code", text, html)
  } catch {
    return Json(c, { ok: false, error: "MailFail", code: "MailFail" }, 500)
  }

  return Json(c, { ok: true })
})

App.post("/api/auth/verify", async c => {
  const Body = await c.req.json().catch(() => ({}))
  const Email = String(Body.email || "").trim().toLowerCase()
  const Code = String(Body.code || "").trim()
  if (!Email || !/^\d{6}$/.test(Code)) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)

  const U = await c.env.DB
    .prepare("SELECT VerifyCodeHash, VerifyExpiresAt, VerifiedAt FROM Users WHERE Email=? LIMIT 1")
    .bind(Email)
    .first<{ VerifyCodeHash: string | null; VerifyExpiresAt: number | null; VerifiedAt: number | null }>()
  if (!U) return Json(c, { ok: false, error: "BadCode", code: "BadCode" }, 401)
  if (U.VerifiedAt) return Json(c, { ok: true })

  const T = NowMs()
  if (!U.VerifyCodeHash || !U.VerifyExpiresAt || U.VerifyExpiresAt < T) return Json(c, { ok: false, error: "CodeExpired", code: "CodeExpired" }, 401)

  const Check = await Sha256B64Url(`${Email}|${Code}`)
  if (Check !== U.VerifyCodeHash) return Json(c, { ok: false, error: "BadCode", code: "BadCode" }, 401)

  await c.env.DB
    .prepare("UPDATE Users SET VerifiedAt=?, VerifyCodeHash=NULL, VerifyExpiresAt=NULL WHERE Email=?")
    .bind(T, Email)
    .run()

  return Json(c, { ok: true })
})

App.post("/api/auth/login", async c => {
  const Body = await c.req.json().catch(() => ({}))
  const Email = String(Body.email || "").trim().toLowerCase()
  const Password = String(Body.password || "")
  if (!Email || !Password) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)

  const User = await c.env.DB
    .prepare("SELECT Id, PassHash, Salt, VerifiedAt FROM Users WHERE Email=? LIMIT 1")
    .bind(Email)
    .first<{ Id: string; PassHash: string; Salt: string; VerifiedAt: number | null }>()
  if (!User) return Json(c, { ok: false, error: "BadCreds", code: "BadCreds" }, 401)

  if (!User.VerifiedAt) return Json(c, { ok: false, error: "Unverified", code: "Unverified" }, 403)

  const Check = await Pbkdf2(Password, User.Salt)
  if (Check !== User.PassHash) return Json(c, { ok: false, error: "BadCreds", code: "BadCreds" }, 401)

  const Token = RandId(32)
  const Exp = NowSec() + 60 * 60 * 24 * 14
  const T = NowMs()

  await c.env.DB
    .prepare("INSERT INTO Sessions(Token, UserId, ExpiresAt, CreatedAt) VALUES(?,?,?,?)")
    .bind(Token, User.Id, Exp, T)
    .run()

  const Res = Json(c, { ok: true })
  Res.headers.append("Set-Cookie", SetCookie(c.req.raw, "Sid", Token, 60 * 60 * 24 * 14))
  return Res
})

App.post("/api/auth/logout", async c => {
  const Token = ReadCookie(c.req.raw, "Sid")
  if (Token) await c.env.DB.prepare("DELETE FROM Sessions WHERE Token=?").bind(Token).run()
  const Res = Json(c, { ok: true })
  Res.headers.append("Set-Cookie", ClearCookie(c.req.raw, "Sid"))
  return Res
})

App.get("/api/me", async c => {
  const UserId = await AuthUserId(c)
  if (!UserId) return Json(c, { ok: true, user: null })
  const Row = await c.env.DB
    .prepare("SELECT Email FROM Users WHERE Id=? LIMIT 1")
    .bind(UserId)
    .first<{ Email: string }>()
  return Json(c, { ok: true, user: { id: UserId, email: Row?.Email || "" } })

})

App.get("/api/notes", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Rs = await c.env.DB
    .prepare("SELECT Id, Title, Content, UpdatedAt, CreatedAt FROM Notes WHERE UserId=? ORDER BY UpdatedAt DESC LIMIT 200")
    .bind(UserId)
    .all()
  return Json(c, { ok: true, items: Rs.results || [] })
})

App.post("/api/notes", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Body = await c.req.json().catch(() => ({}))
  const Title = String(Body.title || "").trim()
  const Content = String(Body.content || "")
  if (!Title) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)
  const Id = RandId(18)
  const T = NowMs()
  await c.env.DB
    .prepare("INSERT INTO Notes(Id, UserId, Title, Content, UpdatedAt, CreatedAt) VALUES(?,?,?,?,?,?)")
    .bind(Id, UserId, Title, Content, T, T)
    .run()
  return Json(c, { ok: true, id: Id })
})

App.put("/api/notes/:id", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Id = c.req.param("id")
  const Body = await c.req.json().catch(() => ({}))
  const Title = String(Body.title || "").trim()
  const Content = String(Body.content || "")
  if (!Title) return Json(c, { ok: false, error: "Invalid", code: "Invalid" }, 400)
  const T = NowMs()
  const R = await c.env.DB
    .prepare("UPDATE Notes SET Title=?, Content=?, UpdatedAt=? WHERE Id=? AND UserId=?")
    .bind(Title, Content, T, Id, UserId)
    .run()
  if (!R.success) return Json(c, { ok: false, error: "Fail", code: "Fail" }, 500)
  return Json(c, { ok: true })
})

App.delete("/api/notes/:id", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Id = c.req.param("id")
  await c.env.DB.prepare("DELETE FROM Notes WHERE Id=? AND UserId=?").bind(Id, UserId).run()
  return Json(c, { ok: true })
})

App.get("/api/files", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Rs = await c.env.DB
    .prepare("SELECT Id, FileName, Mime, Size, CreatedAt FROM Files WHERE UserId=? ORDER BY CreatedAt DESC LIMIT 200")
    .bind(UserId)
    .all()
  return Json(c, { ok: true, items: Rs.results || [] })
})

App.post("/api/files", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Form = await c.req.parseBody()
  const F = Form["file"]
  if (!(F instanceof File)) return Json(c, { ok: false, error: "NoFile", code: "NoFile" }, 400)

  const Id = RandId(18)
  const Key = `${UserId}/${Id}`
  const Size = F.size || 0
  const Mime = F.type || "application/octet-stream"
  const FileName = F.name || "file"
  const T = NowMs()

  await c.env.R2.put(Key, F.stream(), { httpMetadata: { contentType: Mime } })

  await c.env.DB
    .prepare("INSERT INTO Files(Id, UserId, Key, FileName, Mime, Size, CreatedAt) VALUES(?,?,?,?,?,?,?)")
    .bind(Id, UserId, Key, FileName, Mime, Size, T)
    .run()

  return Json(c, { ok: true, id: Id })
})

App.get("/api/files/:id", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Id = c.req.param("id")

  const Row = await c.env.DB
    .prepare("SELECT Key, FileName, Mime FROM Files WHERE Id=? AND UserId=? LIMIT 1")
    .bind(Id, UserId)
    .first<{ Key: string; FileName: string; Mime: string }>()
  if (!Row) return Json(c, { ok: false, error: "NotFound", code: "NotFound" }, 404)

  const Obj = await c.env.R2.get(Row.Key)
  if (!Obj) return Json(c, { ok: false, error: "NotFound", code: "NotFound" }, 404)

  const H = new Headers()
  H.set("Content-Type", Row.Mime || "application/octet-stream")

  const SafeName = (Row.FileName || "file").replace(/["\r\n]/g, "")
  H.set("Content-Disposition", `inline; filename="${SafeName}"`)
  H.set("Cache-Control", "private, max-age=0, must-revalidate")

  return new Response(Obj.body, { headers: H })
})

App.delete("/api/files/:id", MustAuth, async c => {
  const UserId = c.get("UserId") as string
  const Id = c.req.param("id")
  const Row = await c.env.DB
    .prepare("SELECT Key FROM Files WHERE Id=? AND UserId=? LIMIT 1")
    .bind(Id, UserId)
    .first<{ Key: string }>()
  if (Row?.Key) await c.env.R2.delete(Row.Key)
  await c.env.DB.prepare("DELETE FROM Files WHERE Id=? AND UserId=?").bind(Id, UserId).run()
  return Json(c, { ok: true })
})

App.all("*", c => Json(c, { ok: false, error: "NotFound", code: "NotFound" }, 404))

export const onRequest: PagesFunction<Env> = ctx => App.fetch(ctx.request, ctx.env)
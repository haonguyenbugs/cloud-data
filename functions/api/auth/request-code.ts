const B64Url = (u8: Uint8Array) => {
  let s = ""
  for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i])
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

const Txt = (s: string) => new TextEncoder().encode(s)

const GetAccessToken = async (Env: any) => {
  const Body = new URLSearchParams()
  Body.set("client_id", Env.GMAIL_CLIENT_ID)
  Body.set("client_secret", Env.GMAIL_CLIENT_SECRET)
  Body.set("refresh_token", Env.GMAIL_REFRESH_TOKEN)
  Body.set("grant_type", "refresh_token")

  const R = await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: Body })
  const J: any = await R.json().catch(() => null)
  if (!R.ok) throw new Error(J?.error_description || "TokenFail")
  return J.access_token as string
}

const BuildMime = (From: string, To: string, Subject: string, TextBody: string, HtmlBody?: string) => {
  const B = "b_" + crypto.randomUUID().replace(/-/g, "")
  const H: string[] = []
  H.push(`From: ${From}`)
  H.push(`To: ${To}`)
  H.push(`Subject: ${Subject}`)
  H.push(`MIME-Version: 1.0`)
  if (!HtmlBody) {
    H.push(`Content-Type: text/plain; charset="UTF-8"`)
    H.push(`Content-Transfer-Encoding: 7bit`)
    H.push(``)
    H.push(TextBody)
    H.push(``)
    return H.join("\r\n")
  }

  H.push(`Content-Type: multipart/alternative; boundary="${B}"`)
  H.push(``)
  H.push(`--${B}`)
  H.push(`Content-Type: text/plain; charset="UTF-8"`)
  H.push(`Content-Transfer-Encoding: 7bit`)
  H.push(``)
  H.push(TextBody)
  H.push(``)
  H.push(`--${B}`)
  H.push(`Content-Type: text/html; charset="UTF-8"`)
  H.push(`Content-Transfer-Encoding: 7bit`)
  H.push(``)
  H.push(HtmlBody)
  H.push(``)
  H.push(`--${B}--`)
  H.push(``)
  return H.join("\r\n")
}

export const SendGmail = async (Env: any, To: string, Subject: string, TextBody: string, HtmlBody?: string) => {
  const Token = await GetAccessToken(Env)
  const From = `Cloud Data <${Env.GMAIL_FROM}>`
  const Raw = BuildMime(From, To, Subject, TextBody, HtmlBody)
  const RawB64 = B64Url(Txt(Raw))

  const R = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${Token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: RawB64 })
  })

  const J = await R.json().catch(() => null)
  if (!R.ok) throw new Error(J?.error?.message || "SendFail")
  return true
}
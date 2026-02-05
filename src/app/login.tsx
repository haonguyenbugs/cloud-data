import React, { useMemo, useState } from "react"
import { Api, ApiErr } from "../api"
import { useToast } from "../toast"

type Mode = "login" | "register"

type Props = {
  mode: Mode
  onModeChange: (m: Mode) => void
  onSuccess: () => void
  menuOpen: boolean
  onMenuOpen: (v: boolean) => void
}

type Form = {
  Email: string
  Username: string
  Password: string
  Password2: string
  Code: string
}

const Err = (e: unknown): [string, string?] => {
  if (e instanceof ApiErr) {
    if (e.Code === "EmailExists") return ["Email đã tồn tại", "Hãy đăng nhập hoặc dùng email khác"]
    if (e.Code === "BadCreds") return ["Sai email hoặc mật khẩu"]
    if (e.Code === "Invalid") return ["Dữ liệu không hợp lệ"]
    if (e.Code === "Unauthorized") return ["Bạn chưa đăng nhập"]
    return [e.message || "Fail", e.Code]
  }
  return ["Fail"]
}

export default function Login({ mode, onModeChange, onSuccess, menuOpen, onMenuOpen }: Props) {
  const { Push } = useToast()
  const [Busy, SetBusy] = useState(false)
  const [Step, SetStep] = useState<"form" | "code">("form")
  const [F, SetF] = useState<Form>({ Email: "", Username: "", Password: "", Password2: "", Code: "" })

  const IsRegister = mode === "register"
  const CanSubmit = useMemo(() => {
    const EmailOk = F.Email.trim().toLowerCase().includes("@")
    const PassOk = F.Password.length >= 6
    if (!IsRegister) return EmailOk && PassOk
    const UserOk = F.Username.trim().length >= 3
    const Match = F.Password === F.Password2
    return EmailOk && UserOk && PassOk && Match
  }, [F, IsRegister])

  const Set = (k: keyof Form) => (v: string) => SetF(s => ({ ...s, [k]: v }))

  const ReqCode = async () => {
    SetBusy(true)
    try {
      await Api("/api/auth/request-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: F.Email })
      })
      Push("success", "Đã gửi mã", "Kiểm tra email của bạn")
      SetStep("code")
    } catch (e) {
      const [t, d] = Err(e)
      Push("error", t, d)
    } finally {
      SetBusy(false)
    }
  }

  const VerifyAndRegister = async () => {
    SetBusy(true)
    try {
      await Api("/api/auth/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: F.Email, code: F.Code })
      })
      await Api("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: F.Email, username: F.Username, password: F.Password })
      })
      Push("success", "Tạo tài khoản thành công")
      onModeChange("login")
      SetStep("form")
    } catch (e) {
      const [t, d] = Err(e)
      Push("error", t, d)
    } finally {
      SetBusy(false)
    }
  }

  const LoginNow = async () => {
    SetBusy(true)
    try {
      await Api("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: F.Email, password: F.Password })
      })
      Push("success", "Đăng nhập thành công")
      onSuccess()
    } catch (e) {
      const [t, d] = Err(e)
      Push("error", t, d)
    } finally {
      SetBusy(false)
    }
  }

  const Submit = async () => {
    if (Busy) return
    if (!CanSubmit) return Push("info", "Thiếu thông tin")
    if (!IsRegister) return LoginNow()
    if (Step === "form") return ReqCode()
    return VerifyAndRegister()
  }

  const Sheet = menuOpen ? (
    <>
      <div className="SheetMask" onClick={() => onMenuOpen(false)} />
      <div className="Sheet" role="dialog" aria-label="Menu">
        <div className="SheetHandle" />
        <div className="SheetTitle">
          <div className="Brand">
            <img className="LogoImg" src="/cloud-data.png" alt="Cloud Data" />
            <div>
              <b>Cloud Data</b>
              <div style={{ fontSize: 12, color: "var(--Muted)", marginTop: 2 }}>Sign in to continue</div>
            </div>
          </div>
          <button className="IconBtn" onClick={() => onMenuOpen(false)} aria-label="Close">✕</button>
        </div>

        <div className="List">
          <div className="Item">
            <div className="ItemMain"><b>Auth</b><span>Login/Register</span></div>
            <button className="Btn" onClick={() => { onModeChange(IsRegister ? "login" : "register"); SetStep("form") }}>
              {IsRegister ? "Login" : "Register"}
            </button>
          </div>
        </div>
      </div>
    </>
  ) : null

  return (
    <>
      <main className="Shell" aria-label="Auth">
        <header className="Topbar">
          <div className="TopRow">
            <div className="TitleBlock">
              <b>{IsRegister ? "Create account" : "Sign in"}</b>
              <span>Cloud Data</span>
            </div>
            <button className="IconBtn" onClick={() => onMenuOpen(true)} aria-label="Menu">☰</button>
          </div>

          <div className="Search" role="search">
            <span>⌕</span>
            <input placeholder="Search..." disabled />
            <span>⌘K</span>
          </div>
        </header>

        <section className="Grid">
          <section className="Card">
            <div className="CardPad">
              <div className="CardHead">
                <b>{IsRegister ? (Step === "code" ? "Verify email" : "Sign up") : "Sign in"}</b>
                <span>{IsRegister ? "email + username + password" : "email + password"}</span>
              </div>

              <div className="Row">
                <input className="Field" placeholder="Email" value={F.Email} onChange={e => Set("Email")(e.target.value)} />
              </div>

              {IsRegister && Step === "form" && (
                <div className="Row">
                  <input className="Field" placeholder="Username" value={F.Username} onChange={e => Set("Username")(e.target.value)} />
                </div>
              )}

              {Step === "form" ? (
                <>
                  <div className="Row">
                    <input className="Field" type="password" placeholder="Password" value={F.Password} onChange={e => Set("Password")(e.target.value)} />
                  </div>

                  {IsRegister && (
                    <div className="Row">
                      <input className="Field" type="password" placeholder="Confirm password" value={F.Password2} onChange={e => Set("Password2")(e.target.value)} />
                    </div>
                  )}
                </>
              ) : (
                <div className="Row">
                  <input className="Field" placeholder="Verify code" value={F.Code} onChange={e => Set("Code")(e.target.value)} />
                </div>
              )}

              <div className="Row" style={{ display: "flex", gap: 10 }}>
                <button className="Btn Primary" onClick={Submit} disabled={Busy} style={{ width: "100%" }}>
                  {Busy ? "..." : (!IsRegister ? "Login" : (Step === "form" ? "Send code" : "Verify & Create"))}
                </button>
                <button className="Btn" disabled={Busy} style={{ width: "100%" }} onClick={() => { onModeChange(IsRegister ? "login" : "register"); SetStep("form") }}>
                  {IsRegister ? "Login" : "Register"}
                </button>
              </div>

              {IsRegister && Step === "code" && (
                <div className="Row">
                  <button className="Btn" disabled={Busy} style={{ width: "100%" }} onClick={() => SetStep("form")}>
                    Back
                  </button>
                </div>
              )}
            </div>
          </section>

          <section className="Card" aria-label="Preview">
            <div className="CardPad">
              <div className="CardHead"><b>Why Cloud Data</b><span>simple</span></div>
              <div className="List">
                <div className="Item"><div className="ItemMain"><b>Files</b><span>R2 storage</span></div><span style={{ color: "var(--Muted)", fontSize: 12 }}>fast</span></div>
                <div className="Item"><div className="ItemMain"><b>Notes</b><span>D1 database</span></div><span style={{ color: "var(--Muted)", fontSize: 12 }}>safe</span></div>
                <div className="Item"><div className="ItemMain"><b>Session</b><span>httpOnly cookie</span></div><span style={{ color: "var(--Muted)", fontSize: 12 }}>secure</span></div>
              </div>
            </div>
          </section>
        </section>
      </main>
      {Sheet}
    </>
  )
}
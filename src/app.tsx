import React, { useEffect, useState } from "react"
import { Api, ApiErr } from "./api"
import { useToast } from "./toast"
import Login from "./app/login"
import Cloud from "./app/cloud"
import { Sheet } from "lucide-react"

type User = { id: string; email: string } | null
type Note = { Id: string; Title: string; Content: string; UpdatedAt: number; CreatedAt: number }
type CloudFile = { Id: string; FileName: string; Mime: string; Size: number; CreatedAt: number }
type Tab = "overview" | "notes" | "files" | "settings"

type ErrT = readonly [string, string?]

const Title = "Cloud Data"
const Subtitle = "Analytics"

const ErrMsg = (e: unknown): ErrT => {
  if (e instanceof ApiErr) {
    if (e.Code === "EmailExists") return ["Email đã tồn tại", "Hãy đăng nhập hoặc dùng email khác"]
    if (e.Code === "BadCreds") return ["Sai email hoặc mật khẩu"]
    if (e.Code === "Invalid") return ["Dữ liệu không hợp lệ"]
    if (e.Code === "Unauthorized") return ["Bạn chưa đăng nhập"]
    if (e.Code) return [e.message || "Fail", e.Code]
    return [e.message || "Fail"]
  }
  return ["Fail"]
}

export default function App() {
  const { Push } = useToast()

  const [User, SetUser] = useState<User>(null)
  const [Mode, SetMode] = useState<"login" | "register">("login")
  const [Email, SetEmail] = useState("")
  const [Password, SetPassword] = useState("")
  const [Tab, SetTab] = useState<Tab>("overview")
  const [MenuOpen, SetMenuOpen] = useState(false)

  const [Notes, SetNotes] = useState<Note[]>([])
  const [Files, SetFiles] = useState<CloudFile[]>([])

  const [NoteId, SetNoteId] = useState("")
  const [NoteTitle, SetNoteTitle] = useState("")
  const [NoteContent, SetNoteContent] = useState("")

  const IsAuthed = !!User

  const LoadMe = async () => {
    try {
      const j = await Api("/api/me")
      SetUser(j?.user || null)
    } catch {
      SetUser(null)
    }
  }

  const LoadNotes = async () => {
    try {
      const j = await Api("/api/notes")
      SetNotes(j?.items || [])
    } catch {
      SetNotes([])
    }
  }

  const LoadFiles = async () => {
    try {
      const j = await Api("/api/files")
      SetFiles(j?.items || [])
    } catch {
      SetFiles([])
    }
  }

  useEffect(() => {
    LoadMe()
  }, [])

  useEffect(() => {
    if (IsAuthed) {
      LoadNotes()
      LoadFiles()
    }
  }, [IsAuthed])

  useEffect(() => {
    const OnKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") SetMenuOpen(false)
    }
    window.addEventListener("keydown", OnKey)
    return () => window.removeEventListener("keydown", OnKey)
  }, [])

  const Logout = async () => {
    try {
      await Api("/api/auth/logout", { method: "POST" })
    } catch {}
    SetUser(null)
    SetNotes([])
    SetFiles([])
    SetMenuOpen(false)
    Push("info", "Đã đăng xuất")
  }

  if (!IsAuthed) {
    return (
      <>
        <main className="Shell" aria-label="Auth">
          <header className="Topbar">
            <div className="TopRow">
              <div className="TitleBlock">
                <b>{Title}</b>
                <span>{Subtitle}</span>
              </div>
              <button className="IconBtn" onClick={() => SetMenuOpen(true)} aria-label="Menu">☰</button>
            </div>

            <div className="Search" role="search">
              <span>⌕</span>
              <input placeholder="Search..." />
              <span>⌘K</span>
            </div>
          </header>

          <section className="Grid">
            <section className="Card" aria-label="Auth form">
              <Login
                mode={Mode}
                onModeChange={SetMode}
                onSuccess={LoadMe}
                menuOpen={MenuOpen}
                onMenuOpen={SetMenuOpen}
              />
            </section>

            <section className="Card" aria-label="Preview">
              <div className="CardPad">
                <div className="CardHead">
                  <b>Why Cloud Data</b>
                  <span>simple</span>
                </div>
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

  return (
    <Cloud
      user={User}
      notes={Notes}
      files={Files}
      tab={Tab}
      query=""
      noteId={NoteId}
      noteTitle={NoteTitle}
      noteContent={NoteContent}
      menuOpen={MenuOpen}
      onTabChange={(tab) => SetTab(tab)}
      onQueryChange={() => {}}
      onNoteIdChange={SetNoteId}
      onNoteTitleChange={SetNoteTitle}
      onNoteContentChange={SetNoteContent}
      onMenuOpen={SetMenuOpen}
      onLoadNotes={LoadNotes}
      onLoadFiles={LoadFiles}
      onLogout={Logout}
    />
  )
}

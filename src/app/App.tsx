
import React, { useEffect, useMemo, useState } from "react"
import { Menu } from "lucide-react"
import { Api, ApiErr } from "../api"
import { useToast } from "../toast"
import { Sidebar } from "./components/Sidebar"
import { Overview } from "./components/Overview"
import { FilesPage } from "./components/FilesPage"
import { NotesPage } from "./components/NotesPage"
import { SettingsPage } from "./components/SettingsPage"

type User = { id: string; email: string } | null
type Note = { Id: string; Title: string; Content: string; UpdatedAt: number; CreatedAt: number }
type CloudFile = { Id: string; FileName: string; Mime: string; Size: number; CreatedAt: number }

type Tab = "overview" | "files" | "notes" | "settings"

const ErrMsg = (e: unknown) => {
  if (e instanceof ApiErr) {
    const k = (e.Code || e.message || "").toString()
    if (k.includes("EmailExists")) return "Email đã tồn tại"
    if (k.includes("BadCreds")) return "Sai email hoặc mật khẩu"
    if (k.includes("Invalid")) return "Dữ liệu không hợp lệ"
    if (k.includes("Unauthorized")) return "Bạn cần đăng nhập"
    return e.message || "Fail"
  }
  return "Fail"
}

export default function App() {
  const Toast = useToast()

  const [User, SetUser] = useState<User>(null)
  const [Mode, SetMode] = useState<"login" | "register">("login")
  const [Email, SetEmail] = useState("")
  const [Password, SetPassword] = useState("")

  const [Tab, SetTab] = useState<Tab>("overview")
  const [MobileSideOpen, SetMobileSideOpen] = useState(false)

  const [Notes, SetNotes] = useState<Note[]>([])
  const [Files, SetFiles] = useState<CloudFile[]>([])
  const [Busy, SetBusy] = useState(false)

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

  useEffect(() => { LoadMe() }, [])
  useEffect(() => { if (IsAuthed) { LoadNotes(); LoadFiles() } }, [IsAuthed])

  const SubmitAuth = async () => {
    if (Busy) return
    SetBusy(true)
    try {
      const path = Mode === "login" ? "/api/auth/login" : "/api/auth/register"
      await Api(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: Email, password: Password })
      })
      Toast.Push("success", Mode === "login" ? "Đăng nhập thành công" : "Tạo tài khoản thành công")
      if (Mode === "register") SetMode("login")
      await LoadMe()
    } catch (e) {
      Toast.Push("error", "Lỗi", ErrMsg(e))
    } finally {
      SetBusy(false)
    }
  }

  const Logout = async () => {
    try { await Api("/api/auth/logout", { method: "POST" }) } catch {}
    SetUser(null)
    SetNotes([])
    SetFiles([])
    SetMobileSideOpen(false)
    Toast.Push("info", "Đã đăng xuất")
  }

  const UploadFile = async (f: File) => {
    try {
      const fd = new FormData()
      fd.append("file", f)
      await Api("/api/files", { method: "POST", body: fd })
      Toast.Push("success", "Upload xong", f.name)
      await LoadFiles()
    } catch (e) {
      Toast.Push("error", "Upload lỗi", ErrMsg(e))
    }
  }

  const DeleteFile = async (id: string) => {
    try {
      await Api(`/api/files/${id}`, { method: "DELETE" })
      Toast.Push("success", "Đã xoá file")
      await LoadFiles()
    } catch (e) {
      Toast.Push("error", "Xoá lỗi", ErrMsg(e))
    }
  }

  const SaveNote = async () => {
    if (!NoteTitle.trim()) return Toast.Push("info", "Thiếu tiêu đề")
    const body = { title: NoteTitle, content: NoteContent }
    try {
      if (NoteId) {
        await Api(`/api/notes/${NoteId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        })
        Toast.Push("success", "Đã cập nhật note")
      } else {
        const j = await Api("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        })
        SetNoteId(j?.id || "")
        Toast.Push("success", "Đã tạo note")
      }
      await LoadNotes()
    } catch (e) {
      Toast.Push("error", "Lưu lỗi", ErrMsg(e))
    }
  }

  const DeleteNote = async (id: string) => {
    try {
      await Api(`/api/notes/${id}`, { method: "DELETE" })
      if (NoteId === id) { SetNoteId(""); SetNoteTitle(""); SetNoteContent("") }
      Toast.Push("success", "Đã xoá note")
      await LoadNotes()
    } catch (e) {
      Toast.Push("error", "Xoá lỗi", ErrMsg(e))
    }
  }

  const PickNote = (n: Note) => {
    SetNoteId(n.Id)
    SetNoteTitle(n.Title)
    SetNoteContent(n.Content)
    SetTab("notes")
  }

  const NewNote = () => {
    SetNoteId("")
    SetNoteTitle("")
    SetNoteContent("")
    SetTab("notes")
  }

  const TotalSize = useMemo(() => Files.reduce((a, b) => a + (b.Size || 0), 0), [Files])
  const UsedPct = useMemo(() => {
    const gb = TotalSize / (1024 * 1024 * 1024)
    return Math.min(100, Math.round(gb * 20))
  }, [TotalSize])

  const HeaderTitle = useMemo(() => {
    if (!IsAuthed) return Mode === "login" ? "Sign in" : "Create account"
    if (Tab === "overview") return "Dashboard"
    if (Tab === "files") return "Files"
    if (Tab === "notes") return "Notes"
    return "Settings"
  }, [IsAuthed, Mode, Tab])

  if (!IsAuthed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="max-w-md mx-auto px-4 py-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-xl text-gray-900">Clouder</div>
              <div className="text-sm text-gray-600">Cloud Data</div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-6">
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <div className="font-bold text-lg text-gray-900">{Mode === "login" ? "Đăng nhập" : "Đăng ký"}</div>
              <button
                className="text-sm text-blue-600 hover:text-blue-700"
                onClick={() => SetMode(Mode === "login" ? "register" : "login")}
              >
                {Mode === "login" ? "Tạo tài khoản" : "Về đăng nhập"}
              </button>
            </div>

            <div className="space-y-3">
              <input
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-blue-500/30"
                placeholder="Email"
                value={Email}
                onChange={e => SetEmail(e.target.value)}
                autoComplete="email"
              />
              <input
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-blue-500/30"
                type="password"
                placeholder="Password"
                value={Password}
                onChange={e => SetPassword(e.target.value)}
                autoComplete={Mode === "login" ? "current-password" : "new-password"}
              />
              <button
                className="w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition"
                onClick={SubmitAuth}
                disabled={Busy}
              >
                {Busy ? "..." : (Mode === "login" ? "Login" : "Create")}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex">
      <Sidebar
        activeTab={Tab}
        onTabChange={(t) => SetTab(t as any)}
        isMobileOpen={MobileSideOpen}
        onClose={() => SetMobileSideOpen(false)}
        email={User?.email || ""}
        usedPct={UsedPct}
        onLogout={Logout}
      />

      <main className="flex-1 flex flex-col min-h-screen">
        <header className="lg:hidden sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-200 px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => SetMobileSideOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-900" />
            </button>
            <div className="text-gray-900 font-bold">{HeaderTitle}</div>
            <div className="w-10" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {Tab === "overview" && <Overview notes={Notes} files={Files} usedPct={UsedPct} onOpenFiles={() => SetTab("files")} onNewNote={NewNote} />}
            {Tab === "files" && <FilesPage files={Files} onUpload={UploadFile} onDelete={DeleteFile} onRefresh={LoadFiles} />}
            {Tab === "notes" && (
              <NotesPage
                notes={Notes}
                noteId={NoteId}
                title={NoteTitle}
                content={NoteContent}
                onChangeTitle={SetNoteTitle}
                onChangeContent={SetNoteContent}
                onPick={PickNote}
                onNew={NewNote}
                onSave={SaveNote}
                onDelete={DeleteNote}
              />
            )}
            {Tab === "settings" && <SettingsPage email={User?.email || ""} onLogout={Logout} />}
          </div>
        </div>
      </main>
    </div>
  )
}

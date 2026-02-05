import React, { useMemo } from "react"
import { Api, ApiErr } from "../api"
import { useToast } from "../toast"

type User = { id: string; email: string } | null
type Note = { Id: string; Title: string; Content: string; UpdatedAt: number; CreatedAt: number }
type CloudFile = { Id: string; FileName: string; Mime: string; Size: number; CreatedAt: number }
type Tab = "overview" | "files" | "notes" | "settings"
type ErrT = readonly [string, string?]

type CloudProps = {
  user: User
  notes: Note[]
  files: CloudFile[]
  tab: Tab
  query: string
  noteId: string
  noteTitle: string
  noteContent: string
  menuOpen: boolean
  onTabChange: (tab: Tab) => void
  onQueryChange: (q: string) => void
  onNoteIdChange: (id: string) => void
  onNoteTitleChange: (title: string) => void
  onNoteContentChange: (content: string) => void
  onMenuOpen: (open: boolean) => void
  onLoadNotes: () => Promise<void>
  onLoadFiles: () => Promise<void>
  onLogout: () => Promise<void>
}

const FmtSize = (n: number) => {
  const u = ["B", "KB", "MB", "GB", "TB"]
  let x = n
  let i = 0
  while (x >= 1024 && i < u.length - 1) {
    x /= 1024
    i++
  }
  return `${x.toFixed(i ? 2 : 0)} ${u[i]}`
}

const ShortEmail = (s: string) => (s.includes("@") ? s.split("@")[0] : s)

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

export default function Cloud({
  user,
  notes,
  files,
  tab,
  query,
  noteId,
  noteTitle,
  noteContent,
  menuOpen,
  onTabChange,
  onQueryChange,
  onNoteIdChange,
  onNoteTitleChange,
  onNoteContentChange,
  onMenuOpen,
  onLoadNotes,
  onLoadFiles,
  onLogout
}: CloudProps) {
  const { Push } = useToast()

  const UploadFile = async (f: File) => {
    try {
      const fd = new FormData()
      fd.append("file", f)
      await Api("/api/files", { method: "POST", body: fd })
      await onLoadFiles()
      Push("success", "Upload xong", f.name || "")
    } catch (e) {
      const [t, d] = ErrMsg(e)
      Push("error", t, d || "UploadFail")
    }
  }

  const DeleteFile = async (id: string) => {
    try {
      await Api(`/api/files/${id}`, { method: "DELETE" })
      await onLoadFiles()
      Push("info", "Đã xoá file")
    } catch (e) {
      const [t, d] = ErrMsg(e)
      Push("error", t, d)
    }
  }

  const SaveNote = async () => {
    if (!noteTitle.trim()) return Push("info", "Thiếu tiêu đề")
    const body = { title: noteTitle, content: noteContent }
    try {
      if (noteId) {
        await Api(`/api/notes/${noteId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        })
        Push("success", "Đã cập nhật note")
      } else {
        const j = await Api("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        })
        onNoteIdChange(j?.id || "")
        Push("success", "Đã tạo note")
      }
      await onLoadNotes()
    } catch (e) {
      const [t, d] = ErrMsg(e)
      Push("error", t, d)
    }
  }

  const DeleteNote = async (id: string) => {
    try {
      await Api(`/api/notes/${id}`, { method: "DELETE" })
      if (noteId === id) {
        onNoteIdChange("")
        onNoteTitleChange("")
        onNoteContentChange("")
      }
      await onLoadNotes()
      Push("info", "Đã xoá note")
    } catch (e) {
      const [t, d] = ErrMsg(e)
      Push("error", t, d)
    }
  }

  const PickNote = (n: Note) => {
    onNoteIdChange(n.Id)
    onNoteTitleChange(n.Title)
    onNoteContentChange(n.Content)
    onTabChange("notes")
  }

  const NewNote = () => {
    onNoteIdChange("")
    onNoteTitleChange("")
    onNoteContentChange("")
    onTabChange("notes")
  }

  const FilteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return files
    return files.filter(x => (x.FileName || "").toLowerCase().includes(q) || (x.Mime || "").toLowerCase().includes(q))
  }, [files, query])

  const FilteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return notes
    return notes.filter(x => (x.Title || "").toLowerCase().includes(q) || (x.Content || "").toLowerCase().includes(q))
  }, [notes, query])

  const TotalSize = useMemo(() => files.reduce((a, b) => a + (b.Size || 0), 0), [files])

  const Kpi = useMemo(() => {
    const n = notes.length
    const f = files.length
    const gb = TotalSize / (1024 * 1024 * 1024)
    const used = Math.min(100, Math.round(gb * 20))
    return { n, f, used }
  }, [notes.length, files.length, TotalSize])

  const Title = useMemo(() => {
    if (tab === "overview") return "Overview"
    if (tab === "files") return "Files"
    if (tab === "notes") return "Notes"
    return "Settings"
  }, [tab])

  const Subtitle = useMemo(() => {
    if (tab === "overview") return `${files.length} files • ${notes.length} notes`
    if (tab === "files") return `${files.length} items • ${FmtSize(TotalSize)}`
    if (tab === "notes") return `${notes.length} notes`
    return user?.email || ""
  }, [tab, files.length, notes.length, TotalSize, user?.email])

  const Logout = async () => {
    try {
      await Api("/api/auth/logout", { method: "POST" })
    } catch {}
    await onLogout()
    Push("info", "Đã đăng xuất")
  }

  const DesktopSidebar = (
    <aside className="Side" aria-label="Sidebar">
      <div className="SideBrand">
        <img className="LogoImg" src="/cloud-data.png" alt="Cloud Data" />
        <div>
          <b>Cloud Data</b>
          <span>{user?.email ? ShortEmail(user.email) : ""}</span>
        </div>
      </div>

      <div className="SideNav">
        <button className={"SideBtn" + (tab === "overview" ? " Active" : "")} onClick={() => onTabChange("overview")}>
          <i>⌂</i>
          <span>Dashboard</span>
          <em>{Kpi.used}%</em>
        </button>
        <button className={"SideBtn" + (tab === "files" ? " Active" : "")} onClick={() => onTabChange("files")}>
          <i>⇪</i>
          <span>Files</span>
          <em>{files.length}</em>
        </button>
        <button className={"SideBtn" + (tab === "notes" ? " Active" : "")} onClick={() => onTabChange("notes")}>
          <i>✎</i>
          <span>Notes</span>
          <em>{notes.length}</em>
        </button>
        <button className={"SideBtn" + (tab === "settings" ? " Active" : "")} onClick={() => onTabChange("settings")}>
          <i>⚙</i>
          <span>Settings</span>
          <em>⋯</em>
        </button>
      </div>

      <div className="SideFoot">
        <button className="Btn Danger" onClick={Logout} style={{ width: "100%" }}>
          Logout
        </button>
      </div>
    </aside>
  )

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
              <div style={{ fontSize: 12, color: "var(--Muted)", marginTop: 2 }}>{user?.email || ""}</div>
            </div>
          </div>
          <button className="IconBtn" onClick={() => onMenuOpen(false)} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="List" aria-label="Menu list">
          <div className="Item" onClick={() => { onTabChange("overview"); onMenuOpen(false) }} style={{ cursor: "pointer" }}>
            <div className="ItemMain"><b>Overview</b><span>Dashboard</span></div>
            <button className={"Btn" + (tab === "overview" ? " Primary" : "")}>{Kpi.used}%</button>
          </div>
          <div className="Item" onClick={() => { onTabChange("files"); onMenuOpen(false) }} style={{ cursor: "pointer" }}>
            <div className="ItemMain"><b>Files</b><span>Storage</span></div>
            <button className={"Btn" + (tab === "files" ? " Primary" : "")}>{files.length}</button>
          </div>
          <div className="Item" onClick={() => { onTabChange("notes"); onMenuOpen(false) }} style={{ cursor: "pointer" }}>
            <div className="ItemMain"><b>Notes</b><span>Workspace</span></div>
            <button className={"Btn" + (tab === "notes" ? " Primary" : "")}>{notes.length}</button>
          </div>
          <div className="Item" onClick={() => { onTabChange("settings"); onMenuOpen(false) }} style={{ cursor: "pointer" }}>
            <div className="ItemMain"><b>Settings</b><span>Account</span></div>
            <button className={"Btn" + (tab === "settings" ? " Primary" : "")}>⋯</button>
          </div>

          <div className="Item">
            <div className="ItemMain"><b>Logout</b><span>End session</span></div>
            <button className="Btn Danger" onClick={Logout}>Logout</button>
          </div>
        </div>
      </div>
    </>
  ) : null

  const BottomNav = (
    <nav className="BottomNav" aria-label="Bottom navigation">
      <div className="BottomRow">
        <button className={"NavBtn" + (tab === "overview" ? " Active" : "")} onClick={() => onTabChange("overview")}>
          <i>⌂</i><span>Home</span>
        </button>
        <button className={"NavBtn" + (tab === "files" ? " Active" : "")} onClick={() => onTabChange("files")}>
          <i>⇪</i><span>Files</span>
        </button>
        <button className={"NavBtn" + (tab === "notes" ? " Active" : "")} onClick={() => onTabChange("notes")}>
          <i>✎</i><span>Notes</span>
        </button>
        <button className={"NavBtn" + (tab === "settings" ? " Active" : "")} onClick={() => onTabChange("settings")}>
          <i>⚙</i><span>Settings</span>
        </button>
      </div>
    </nav>
  )

  return (
    <>
      <div className="Layout">
        {DesktopSidebar}

        <main className="Shell ShellMain" aria-label="App">
          <header className="Topbar">
            <div className="TopRow">
              <div className="TitleBlock">
                <b>{Title}</b>
                <span>{Subtitle}</span>
              </div>
              <button className="IconBtn" onClick={() => onMenuOpen(true)} aria-label="Menu">☰</button>
            </div>

            <div className="Search" role="search">
              <span>⌕</span>
              <input value={query} onChange={e => onQueryChange(e.target.value)} placeholder="Search..." />
              <span>{tab.toUpperCase()}</span>
            </div>
          </header>

          <section className="Grid" aria-label="Content">
            <section className="Card" aria-label="Overview">
              <div className="CardPad">
                <div className="CardHead">
                  <b>Stats</b>
                  <span>storage</span>
                </div>

                <div className="Kpis">
                  <div className="Kpi"><b>{files.length}</b><span>Files</span></div>
                  <div className="Kpi"><b>{notes.length}</b><span>Notes</span></div>
                  <div className="Kpi"><b>{Kpi.used}%</b><span>Usage</span></div>
                </div>

                <div className="Row" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button className="Btn Primary" onClick={() => onTabChange("files")}>Open Files</button>
                  <button className="Btn" onClick={NewNote}>New Note</button>
                  <button className="Btn" onClick={() => onTabChange("settings")}>Settings</button>
                </div>
              </div>
            </section>

            <section className="Card" aria-label="Main list">
              <div className="CardPad">
                <div className="CardHead">
                  <b>{tab === "files" ? "Your files" : tab === "notes" ? "Your notes" : tab === "settings" ? "Settings" : "Recent"}</b>
                  <span>{tab}</span>
                </div>

                {tab === "files" && (
                  <>
                    <div className="Row">
                      <input
                        className="Field"
                        type="file"
                        onChange={e => {
                          const f = e.target.files?.[0]
                          if (f) UploadFile(f)
                          e.currentTarget.value = ""
                        }}
                      />
                    </div>

                    <div className="List">
                      {FilteredFiles.slice(0, 12).map(x => (
                        <div className="Item" key={x.Id}>
                          <div className="ItemMain">
                            <b>{x.FileName}</b>
                            <span>{FmtSize(x.Size)} • {x.Mime}</span>
                          </div>
                          <div style={{ display: "flex", gap: 10 }}>
                            <a className="Btn" href={`/api/files/${x.Id}`} target="_blank" rel="noreferrer">Open</a>
                            <button className="Btn Danger" onClick={() => DeleteFile(x.Id)}>Delete</button>
                          </div>
                        </div>
                      ))}
                      {!FilteredFiles.length && <div style={{ color: "var(--Muted)", fontSize: 12 }}>No files</div>}
                    </div>
                  </>
                )}

                {tab === "notes" && (
                  <>
                    <div className="Row" style={{ display: "flex", gap: 10 }}>
                      <button className="Btn Primary" onClick={NewNote} style={{ width: "100%" }}>New</button>
                      {noteId && <button className="Btn Danger" onClick={() => DeleteNote(noteId)} style={{ width: "100%" }}>Delete</button>}
                    </div>

                    <div className="Row">
                      <input className="Field" placeholder="Title" value={noteTitle} onChange={e => onNoteTitleChange(e.target.value)} />
                    </div>
                    <div className="Row">
                      <textarea className="Field TextArea" placeholder="Content" value={noteContent} onChange={e => onNoteContentChange(e.target.value)} />
                    </div>
                    <div className="Row">
                      <button className="Btn Primary" onClick={SaveNote} style={{ width: "100%" }}>{noteId ? "Update note" : "Create note"}</button>
                    </div>

                    <hr style={{ border: 0, height: 1, background: "var(--Line)", margin: "14px 0" }} />

                    <div className="List">
                      {FilteredNotes.slice(0, 10).map(n => (
                        <div className="Item" key={n.Id} onClick={() => PickNote(n)} style={{ cursor: "pointer" }}>
                          <div className="ItemMain">
                            <b>{n.Title}</b>
                            <span>{new Date(n.UpdatedAt).toLocaleString()}</span>
                          </div>
                          <button className="Btn Danger" onClick={e => { e.stopPropagation(); DeleteNote(n.Id) }}>Delete</button>
                        </div>
                      ))}
                      {!FilteredNotes.length && <div style={{ color: "var(--Muted)", fontSize: 12 }}>No notes</div>}
                    </div>
                  </>
                )}

                {tab === "overview" && (
                  <div className="List">
                    {files.slice(0, 6).map(x => (
                      <div className="Item" key={x.Id}>
                        <div className="ItemMain">
                          <b>{x.FileName}</b>
                          <span>{new Date(x.CreatedAt).toLocaleString()}</span>
                        </div>
                        <a className="Btn" href={`/api/files/${x.Id}`} target="_blank" rel="noreferrer">Open</a>
                      </div>
                    ))}
                    {!files.length && <div style={{ color: "var(--Muted)", fontSize: 12 }}>Upload something to see recent</div>}
                  </div>
                )}

                {tab === "settings" && (
                  <div className="List">
                    <div className="Item">
                      <div className="ItemMain"><b>Account</b><span>{user?.email}</span></div>
                      <button className="Btn" onClick={() => onMenuOpen(true)}>Menu</button>
                    </div>
                    <div className="Item">
                      <div className="ItemMain"><b>Logout</b><span>End session</span></div>
                      <button className="Btn Danger" onClick={Logout}>Logout</button>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </section>
        </main>
      </div>

      {BottomNav}
      {Sheet}
    </>
  )
}

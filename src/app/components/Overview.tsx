
import React, { useMemo } from "react"
import { FileText, HardDrive, StickyNote, Plus } from "lucide-react"

type Note = { Id: string; Title: string; Content: string; UpdatedAt: number; CreatedAt: number }
type CloudFile = { Id: string; FileName: string; Mime: string; Size: number; CreatedAt: number }

const FmtSize = (n: number) => {
  const u = ["B", "KB", "MB", "GB"]
  let x = n
  let i = 0
  while (x >= 1024 && i < u.length - 1) { x /= 1024; i++ }
  return `${x.toFixed(i ? 2 : 0)} ${u[i]}`
}

export function Overview(props: {
  notes: Note[]
  files: CloudFile[]
  usedPct: number
  onOpenFiles: () => void
  onNewNote: () => void
}) {
  const TotalSize = useMemo(() => props.files.reduce((a, b) => a + (b.Size || 0), 0), [props.files])
  const RecentFiles = props.files.slice(0, 6)
  const RecentNotes = props.notes.slice(0, 6)

  return (
    <div className="space-y-6">
      <div className="hidden lg:flex items-center justify-between">
        <div>
          <div className="text-2xl font-bold text-gray-900">Dashboard</div>
          <div className="text-sm text-gray-600">Files + Notes (D1/R2)</div>
        </div>
        <div className="flex gap-3">
          <button onClick={props.onNewNote} className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> New note
          </button>
          <button onClick={props.onOpenFiles} className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 font-semibold hover:bg-gray-50 active:scale-[0.99] transition inline-flex items-center gap-2">
            <HardDrive className="w-4 h-4" /> Open files
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Files</div>
            <HardDrive className="w-5 h-5 text-blue-600" />
          </div>
          <div className="mt-3 text-2xl font-bold text-gray-900">{props.files.length}</div>
          <div className="mt-1 text-sm text-gray-600">{FmtSize(TotalSize)}</div>
        </div>

        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Notes</div>
            <StickyNote className="w-5 h-5 text-blue-600" />
          </div>
          <div className="mt-3 text-2xl font-bold text-gray-900">{props.notes.length}</div>
          <div className="mt-1 text-sm text-gray-600">Recent activity</div>
        </div>

        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-5 shadow-sm sm:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Usage</div>
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-4">
            <div className="text-2xl font-bold text-gray-900">{props.usedPct}%</div>
            <div className="flex-1 h-3 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${props.usedPct}%` }} />
            </div>
          </div>
          <div className="mt-1 text-sm text-gray-600">Demo quota: 5GB = 100%</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="font-semibold text-gray-900">Recent files</div>
          <div className="mt-3 space-y-2">
            {RecentFiles.map(f => (
              <a key={f.Id} href={`/api/files/${f.Id}`} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 px-3 py-2 rounded-xl hover:bg-gray-50 transition">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{f.FileName}</div>
                  <div className="text-xs text-gray-600 truncate">{f.Mime}</div>
                </div>
                <div className="text-xs text-gray-600">{FmtSize(f.Size || 0)}</div>
              </a>
            ))}
            {!RecentFiles.length && <div className="text-sm text-gray-600">No files</div>}
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="font-semibold text-gray-900">Recent notes</div>
          <div className="mt-3 space-y-2">
            {RecentNotes.map(n => (
              <div key={n.Id} className="flex items-center justify-between gap-4 px-3 py-2 rounded-xl">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{n.Title}</div>
                  <div className="text-xs text-gray-600 truncate">{new Date(n.UpdatedAt).toLocaleString()}</div>
                </div>
              </div>
            ))}
            {!RecentNotes.length && <div className="text-sm text-gray-600">No notes</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

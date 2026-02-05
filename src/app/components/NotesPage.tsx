
import React, { useMemo, useState } from "react"
import { Plus, Save, Trash2, Search } from "lucide-react"

type Note = { Id: string; Title: string; Content: string; UpdatedAt: number; CreatedAt: number }

export function NotesPage(props: {
  notes: Note[]
  noteId: string
  title: string
  content: string
  onChangeTitle: (s: string) => void
  onChangeContent: (s: string) => void
  onPick: (n: Note) => void
  onNew: () => void
  onSave: () => void
  onDelete: (id: string) => void
}) {
  const [Q, SetQ] = useState("")
  const Items = useMemo(() => {
    const q = Q.trim().toLowerCase()
    if (!q) return props.notes
    return props.notes.filter(x => (x.Title || "").toLowerCase().includes(q) || (x.Content || "").toLowerCase().includes(q))
  }, [props.notes, Q])

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <div className="space-y-4">
        <div className="hidden lg:flex items-center justify-between gap-3">
          <div>
            <div className="text-2xl font-bold text-gray-900">Notes</div>
            <div className="text-sm text-gray-600">D1 database</div>
          </div>
          <div className="flex gap-3">
            <button onClick={props.onNew} className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 font-semibold hover:bg-gray-50 active:scale-[0.99] transition inline-flex items-center gap-2">
              <Plus className="w-4 h-4" /> New
            </button>
            <button onClick={props.onSave} className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition inline-flex items-center gap-2">
              <Save className="w-4 h-4" /> {props.noteId ? "Update" : "Create"}
            </button>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-5 space-y-3">
          <input
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-blue-500/30"
            placeholder="Title"
            value={props.title}
            onChange={e => props.onChangeTitle(e.target.value)}
          />
          <textarea
            className="w-full min-h-[280px] px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:ring-2 focus:ring-blue-500/30 resize-y"
            placeholder="Content"
            value={props.content}
            onChange={e => props.onChangeContent(e.target.value)}
          />
          <div className="flex gap-3 lg:hidden">
            <button onClick={props.onNew} className="flex-1 px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 font-semibold active:scale-[0.99] transition inline-flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> New
            </button>
            <button onClick={props.onSave} className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold active:scale-[0.99] transition inline-flex items-center justify-center gap-2">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>

          {props.noteId && (
            <button
              onClick={() => props.onDelete(props.noteId)}
              className="w-full px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-semibold hover:bg-red-100 active:scale-[0.99] transition inline-flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" /> Delete note
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-4 flex items-center gap-3">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            className="w-full bg-transparent outline-none text-gray-900 placeholder:text-gray-500"
            placeholder="Search notes..."
            value={Q}
            onChange={e => SetQ(e.target.value)}
          />
          <div className="text-xs text-gray-600">{Items.length}</div>
        </div>

        <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-100">
            {Items.slice(0, 200).map(n => (
              <div
                key={n.Id}
                className="p-4 hover:bg-gray-50 cursor-pointer flex items-center justify-between gap-3"
                onClick={() => props.onPick(n)}
              >
                <div className="min-w-0">
                  <div className="font-semibold text-gray-900 truncate">{n.Title}</div>
                  <div className="text-sm text-gray-600 truncate">{new Date(n.UpdatedAt).toLocaleString()}</div>
                </div>
                <button
                  className="px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 shrink-0"
                  onClick={(e) => { e.stopPropagation(); props.onDelete(n.Id) }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {!Items.length && <div className="p-6 text-sm text-gray-600">No notes</div>}
          </div>
        </div>
      </div>
    </div>
  )
}


import React, { useMemo, useState } from "react"
import { Upload, Trash2, RefreshCcw, ExternalLink, Search } from "lucide-react"

type CloudFile = { Id: string; FileName: string; Mime: string; Size: number; CreatedAt: number }

const FmtSize = (n: number) => {
  const u = ["B", "KB", "MB", "GB"]
  let x = n
  let i = 0
  while (x >= 1024 && i < u.length - 1) { x /= 1024; i++ }
  return `${x.toFixed(i ? 2 : 0)} ${u[i]}`
}

export function FilesPage(props: {
  files: CloudFile[]
  onUpload: (f: File) => void
  onDelete: (id: string) => void
  onRefresh: () => void
}) {
  const [Q, SetQ] = useState("")
  const Items = useMemo(() => {
    const q = Q.trim().toLowerCase()
    if (!q) return props.files
    return props.files.filter(x => (x.FileName || "").toLowerCase().includes(q) || (x.Mime || "").toLowerCase().includes(q))
  }, [props.files, Q])

  return (
    <div className="space-y-6">
      <div className="hidden lg:flex items-center justify-between gap-4">
        <div>
          <div className="text-2xl font-bold text-gray-900">Files</div>
          <div className="text-sm text-gray-600">R2 storage</div>
        </div>
        <div className="flex gap-3">
          <label className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition inline-flex items-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4" /> Upload
            <input
              className="hidden"
              type="file"
              onChange={e => {
                const f = e.target.files?.[0]
                if (f) props.onUpload(f)
                e.currentTarget.value = ""
              }}
            />
          </label>
          <button onClick={props.onRefresh} className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 font-semibold hover:bg-gray-50 active:scale-[0.99] transition inline-flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-4 flex items-center gap-3">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          className="w-full bg-transparent outline-none text-gray-900 placeholder:text-gray-500"
          placeholder="Search file name / mime..."
          value={Q}
          onChange={e => SetQ(e.target.value)}
        />
        <div className="text-xs text-gray-600">{Items.length}</div>
      </div>

      <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100">
          {Items.slice(0, 200).map(x => (
            <div key={x.Id} className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-semibold text-gray-900 truncate">{x.FileName}</div>
                <div className="text-sm text-gray-600 truncate">{FmtSize(x.Size || 0)} • {x.Mime}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a className="px-3 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 inline-flex items-center gap-2" href={`/api/files/${x.Id}`} target="_blank" rel="noreferrer">
                  <ExternalLink className="w-4 h-4" /> Open
                </a>
                <button className="px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 inline-flex items-center gap-2" onClick={() => props.onDelete(x.Id)}>
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
          {!Items.length && <div className="p-6 text-sm text-gray-600">No files</div>}
        </div>
      </div>

      <div className="lg:hidden flex gap-3">
        <label className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold active:scale-[0.99] transition inline-flex items-center justify-center gap-2 cursor-pointer">
          <Upload className="w-4 h-4" /> Upload
          <input
            className="hidden"
            type="file"
            onChange={e => {
              const f = e.target.files?.[0]
              if (f) props.onUpload(f)
              e.currentTarget.value = ""
            }}
          />
        </label>
        <button onClick={props.onRefresh} className="px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 font-semibold active:scale-[0.99] transition inline-flex items-center gap-2">
          <RefreshCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

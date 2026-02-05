
import React from "react"
import { BarChart3, FileText, Settings, StickyNote, X, LogOut } from "lucide-react"

const ShortEmail = (s: string) => (s.includes("@") ? s.split("@")[0] : s)

export function Sidebar(props: {
  activeTab: string
  onTabChange: (t: string) => void
  isMobileOpen: boolean
  onClose: () => void
  email: string
  usedPct: number
  onLogout: () => void
}) {
  const Items = [
    { id: "overview", label: "Dashboard", icon: BarChart3 },
    { id: "files", label: "Files", icon: FileText },
    { id: "notes", label: "Notes", icon: StickyNote },
    { id: "settings", label: "Settings", icon: Settings },
  ] as const

  const Body = (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between gap-3 lg:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-gray-900">Clouder</div>
              <div className="text-sm text-gray-600">{ShortEmail(props.email || "")}</div>
            </div>
          </div>

          <button className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors" onClick={props.onClose}>
            <X className="w-5 h-5 text-gray-900" />
          </button>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {Items.map(item => {
          const Active = props.activeTab === item.id
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => { props.onTabChange(item.id); props.onClose() }}
              className={[
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors",
                Active ? "bg-blue-50 text-blue-700 border border-blue-100" : "text-gray-700 hover:bg-gray-50"
              ].join(" ")}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 space-y-3">
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Storage</span>
            <span className="text-sm text-gray-600">{props.usedPct}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${props.usedPct}%` }} />
          </div>
        </div>

        <button
          onClick={props.onLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-semibold hover:bg-red-100 transition"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  )

  return (
    <>
      <div className="hidden lg:block w-72 h-screen sticky top-0">{Body}</div>

      {props.isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/20" onClick={props.onClose} />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] shadow-2xl">
            {Body}
          </div>
        </div>
      )}
    </>
  )
}

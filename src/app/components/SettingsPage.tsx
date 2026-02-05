
import React from "react"
import { LogOut, User } from "lucide-react"

export function SettingsPage(props: { email: string; onLogout: () => void }) {
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="hidden lg:block">
        <div className="text-2xl font-bold text-gray-900">Settings</div>
        <div className="text-sm text-gray-600">Account</div>
      </div>

      <div className="bg-white/70 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-gray-900 truncate">{props.email}</div>
            <div className="text-sm text-gray-600">HttpOnly session cookie</div>
          </div>
        </div>

        <div className="mt-5">
          <button
            onClick={props.onLogout}
            className="w-full px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-semibold hover:bg-red-100 active:scale-[0.99] transition inline-flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  )
}

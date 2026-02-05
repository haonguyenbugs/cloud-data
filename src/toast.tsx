import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react"

type ToastType = "success" | "error" | "info"
type ToastItem = { Id: string; Type: ToastType; Title: string; Desc?: string; TtlMs: number }

type ToastCtx = {
  Push: (Type: ToastType, Title: string, Desc?: string, TtlMs?: number) => void
  Remove: (Id: string) => void
}

const Ctx = createContext<ToastCtx | null>(null)

const Rid = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [Items, SetItems] = useState<ToastItem[]>([])
  const Timers = useRef<Map<string, number>>(new Map())

  const Remove = useCallback((Id: string) => {
    const t = Timers.current.get(Id)
    if (t) { window.clearTimeout(t); Timers.current.delete(Id) }
    SetItems(s => s.filter(x => x.Id !== Id))
  }, [])

  const Push = useCallback((Type: ToastType, Title: string, Desc?: string, TtlMs = 2400) => {
    const Id = Rid()
    const It: ToastItem = { Id, Type, Title, Desc, TtlMs }
    SetItems(s => [It, ...s].slice(0, 4))
    const t = window.setTimeout(() => Remove(Id), TtlMs)
    Timers.current.set(Id, t)
  }, [Remove])

  const V = useMemo(() => ({ Push, Remove }), [Push, Remove])

  return (
    <Ctx.Provider value={V}>
      {children}
      <div className="ToastWrap" aria-live="polite" aria-relevant="additions removals">
        {Items.map(x => (
          <ToastCard key={x.Id} It={x} OnClose={Remove} />
        ))}
      </div>
    </Ctx.Provider>
  )
}

export const useToast = () => {
  const v = useContext(Ctx)
  if (!v) throw new Error("ToastProvider missing")
  return v
}

const ToastDot = ({ Type }: { Type: ToastType }) => {
  if (Type === "success") return <span className="ToastDot Ok" />
  if (Type === "error") return <span className="ToastDot Err" />
  return <span className="ToastDot Info" />
}

const ToastCard = ({ It, OnClose }: { It: ToastItem; OnClose: (Id: string) => void }) => {
  const StartX = useRef<number | null>(null)

  return (
    <div
      className={"Toast " + (It.Type === "success" ? "TSuccess" : It.Type === "error" ? "TError" : "TInfo")}
      role="status"
      onPointerDown={e => { StartX.current = e.clientX }}
      onPointerUp={e => {
        const sx = StartX.current
        StartX.current = null
        if (sx == null) return
        const dx = e.clientX - sx
        if (Math.abs(dx) > 80) OnClose(It.Id)
      }}
    >
      <ToastDot Type={It.Type} />
      <div className="ToastMain">
        <b>{It.Title}</b>
        {It.Desc ? <span>{It.Desc}</span> : null}
      </div>
      <button className="ToastX" onClick={() => OnClose(It.Id)} aria-label="Close">✕</button>
    </div>
  )
}
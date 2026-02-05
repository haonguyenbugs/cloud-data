export class ApiErr extends Error {
  Status: number
  Code?: string
  constructor(Msg: string, Status: number, Code?: string) {
    super(Msg)
    this.Status = Status
    this.Code = Code
  }
}

export const Api = async <T = any>(Path: string, Init?: RequestInit): Promise<T> => {
  const R = await fetch(Path, { ...Init, credentials: "include" })
  const Ct = (R.headers.get("Content-Type") || "").toLowerCase()

  let J: any = null
  if (Ct.includes("application/json")) J = await R.json().catch(() => null)

  if (!R.ok) throw new ApiErr(J?.error || R.statusText || "RequestFail", R.status, J?.code)
  if (J && J.ok === false) throw new ApiErr(J.error || "RequestFail", R.status, J.code)
  return (J ?? (R as any)) as T
}
import { PLANS, scaleLimit, type PlanId } from "@daubs/shared"

export const PRICES: Record<PlanId, { monthly: number, yearly?: number } | null> = {
  free: { monthly: 0 },
  pro: null,
  ultra: null,
}

const FREE_DAILY = {
  messages: 200,
  webSearch: 50,
  fetchUrl: 100,
  runCode: 30,
  cloudBrowser: 20,
  askDaub: 50,
  connected: 150,
}

const n = (v: number) => v.toLocaleString("en-US")

const perPlan = (base: number) =>
  Object.fromEntries((Object.keys(PLANS) as PlanId[]).map((id) => [id, n(scaleLimit(base, PLANS[id]))])) as Record<PlanId, string>

const every = { free: true, pro: true, ultra: true } as const

export type Cell = string | boolean

export interface CompareGroup {
  title: string
  note?: string
  rows: { label: string, hint?: string, values: Record<PlanId, Cell> }[]
}

export const COMPARE: CompareGroup[] = [
  {
    title: "Every day",
    note: "Resets at midnight UTC",
    rows: [
      { label: "Messages", values: perPlan(FREE_DAILY.messages) },
      { label: "Web searches", values: perPlan(FREE_DAILY.webSearch) },
      { label: "Pages and files opened", values: perPlan(FREE_DAILY.fetchUrl) },
      { label: "Code runs", values: perPlan(FREE_DAILY.runCode) },
      { label: "Cloud browser tasks", values: perPlan(FREE_DAILY.cloudBrowser) },
      { label: "Questions to your other Daubs", values: perPlan(FREE_DAILY.askDaub) },
      { label: "Mail, calendar and drive actions", hint: "Gmail, Google Calendar, Google Drive, Proton Mail", values: perPlan(FREE_DAILY.connected) },
    ],
  },
  {
    title: "Your Daubs",
    rows: [
      { label: "Daubs you can make", values: { free: n(PLANS.free.daubs), pro: n(PLANS.pro.daubs), ultra: n(PLANS.ultra.daubs) } },
      { label: "Messages a minute", values: { free: n(PLANS.free.perMinute), pro: n(PLANS.pro.perMinute), ultra: n(PLANS.ultra.perMinute) } },
      { label: "Every Daub and every tool", values: every },
      { label: "Every AI model", values: every },
      { label: "Memory", values: every },
      { label: "Files and voice", values: every },
      { label: "Download or delete your data", values: every },
    ],
  },
]
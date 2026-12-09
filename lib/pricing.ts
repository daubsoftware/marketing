import { PLANS, scaleLimit, type PlanId } from "@/lib/shared"

export const PRICES: Record<PlanId, { monthly: number, yearly?: number } | null> = {
  pro: null,
  ultra: null,
  max: null,
}

const BASE_DAILY = {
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

const every = { pro: true, ultra: true, max: true } as const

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
      { label: "Messages", values: perPlan(BASE_DAILY.messages) },
      { label: "Web searches", values: perPlan(BASE_DAILY.webSearch) },
      { label: "Pages and files opened", values: perPlan(BASE_DAILY.fetchUrl) },
      { label: "Code runs", values: perPlan(BASE_DAILY.runCode) },
      { label: "Cloud browser tasks", values: perPlan(BASE_DAILY.cloudBrowser) },
      { label: "Questions to your other Daubs", values: perPlan(BASE_DAILY.askDaub) },
      { label: "Mail, calendar and drive actions", hint: "Gmail, Google Calendar, Google Drive, Proton Mail", values: perPlan(BASE_DAILY.connected) },
    ],
  },
  {
    title: "Your Daubs",
    rows: [
      { label: "Daubs you can make", values: { pro: n(PLANS.pro.daubs), ultra: n(PLANS.ultra.daubs), max: n(PLANS.max.daubs) } },
      { label: "Messages a minute", values: { pro: n(PLANS.pro.perMinute), ultra: n(PLANS.ultra.perMinute), max: n(PLANS.max.perMinute) } },
      { label: "Every Daub and every tool", values: every },
      { label: "Every AI model", values: every },
      { label: "Memory", values: every },
      { label: "Files and voice", values: every },
      { label: "Download or delete your data", values: every },
    ],
  },
]
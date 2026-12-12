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
  moreApps: 4,
  images: 30,
  team: 40,
}

const BASE_BUDGET_USD = 0.06

const usd = (v: number) => `$${v.toFixed(2)}`

const budget = Object.fromEntries((Object.keys(PLANS) as PlanId[]).map((id) => [id, usd(BASE_BUDGET_USD * PLANS[id].allowance)])) as Record<PlanId, string>

const n = (v: number) => v.toLocaleString("en-US")

const perPlan = (base: number) =>
  Object.fromEntries((Object.keys(PLANS) as PlanId[]).map((id) => [id, n(scaleLimit(base, PLANS[id]))])) as Record<PlanId, string>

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
      { label: "AI budget", hint: "The most your models, searches and code runs can cost in a day. You get a message when it runs out.", values: budget },
      { label: "Web searches", values: perPlan(BASE_DAILY.webSearch) },
      { label: "Pages and files opened", values: perPlan(BASE_DAILY.fetchUrl) },
      { label: "Images read", hint: "Photos and screenshots you attach to messages", values: perPlan(BASE_DAILY.images) },
      { label: "Code runs", values: perPlan(BASE_DAILY.runCode) },
      { label: "Cloud browser tasks", values: perPlan(BASE_DAILY.cloudBrowser) },
      { label: "Questions to your other Daubs", values: perPlan(BASE_DAILY.askDaub) },
      { label: "Team tasks", hint: "A Daub hiring helpers and handing them parts of a job", values: perPlan(BASE_DAILY.team) },
      { label: "Mail, calendar and drive actions", hint: "Gmail, Google Calendar, Google Drive, Proton Mail", values: perPlan(BASE_DAILY.connected) },
      { label: "Actions in your other apps", hint: "Slack, GitHub, Trello and the other apps you connect", values: perPlan(BASE_DAILY.moreApps) },
    ],
  },
  {
    title: "Models and room",
    rows: [
      { label: "Models", values: Object.fromEntries((Object.keys(PLANS) as PlanId[]).map((id) => [id, PLANS[id].sonnet ? "DeepSeek, Claude Haiku, Claude Sonnet" : PLANS[id].claude ? "DeepSeek, Claude Haiku" : "DeepSeek"])) as Record<PlanId, string> },
      { label: "Daubs you can make", values: { pro: n(PLANS.pro.daubs), ultra: n(PLANS.ultra.daubs), max: n(PLANS.max.daubs) } },
      { label: "Messages a minute", values: { pro: n(PLANS.pro.perMinute), ultra: n(PLANS.ultra.perMinute), max: n(PLANS.max.perMinute) } },
    ],
  },
]
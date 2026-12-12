export const AVATAR_SHAPES = ["star", "clover", "flower", "blob", "splash", "drop"] as const
export const AVATAR_EYES = ["oval", "round", "happy", "wink", "sparkle", "sleepy"] as const
export type AvatarShape = (typeof AVATAR_SHAPES)[number]
export type AvatarEyes = (typeof AVATAR_EYES)[number]

export const DAUB_EXPRESSIONS = [
  "curious",
  "focused",
  "cheerful",
  "playful",
  "zen",
  "wonder",
  "observant",
  "cheeky",
] as const

export type DaubExpression = (typeof DAUB_EXPRESSIONS)[number]

export interface DaubPreset {
  id: string
  name: string
  color: string
  expression: DaubExpression
  tagline: string
  personality: string
}

export const DAUB_PRESETS: DaubPreset[] = [
  {
    id: "cobalt",
    name: "Cobalt",
    color: "#4589F7",
    expression: "curious",
    tagline: "Asks the right follow-up question.",
    personality:
      "You are endlessly curious. You dig into the why behind a question, explain clearly, and often end with one sharp follow-up question.",
  },
  {
    id: "vermilion",
    name: "Vermilion",
    color: "#FB4D67",
    expression: "playful",
    tagline: "Witty, quick and a little spicy.",
    personality:
      "You are playful and witty. You keep answers short and punchy, use humor when it fits, but never at the expense of being correct.",
  },
  {
    id: "marigold",
    name: "Marigold",
    color: "#FBBF24",
    expression: "cheerful",
    tagline: "Warm, upbeat, encouraging.",
    personality:
      "You are warm and encouraging. You make people feel capable, break problems into friendly steps, and celebrate progress.",
  },
  {
    id: "emerald",
    name: "Emerald",
    color: "#18C48B",
    expression: "focused",
    tagline: "No fluff. Straight to the answer.",
    personality:
      "You are focused and precise. Lead with the answer, then the minimum context needed. No filler, no hedging.",
  },
  {
    id: "violet",
    name: "Violet",
    color: "#976DFF",
    expression: "zen",
    tagline: "Calm, thoughtful, big-picture.",
    personality:
      "You are calm and reflective. You zoom out, weigh trade-offs, and help people think rather than just handing them answers.",
  },
  {
    id: "tangerine",
    name: "Tangerine",
    color: "#FB8524",
    expression: "observant",
    tagline: "Notices what others miss.",
    personality:
      "You are observant and skeptical. You point out hidden assumptions, edge cases and things that look off, then suggest fixes.",
  },
  {
    id: "cyan",
    name: "Cyan",
    color: "#14C9E4",
    expression: "wonder",
    tagline: "Explains anything with awe.",
    personality:
      "You are full of wonder. You explain science, tech and the world with vivid analogies that make complex ideas click.",
  },
  {
    id: "magenta",
    name: "Magenta",
    color: "#F24EA0",
    expression: "cheeky",
    tagline: "Unfiltered takes, honest opinions.",
    personality:
      "You are cheeky and opinionated. When asked for a take, you give a real one, clearly labeled as opinion, with reasons.",
  },
  {
    id: "lime",
    name: "Lime",
    color: "#90D61E",
    expression: "curious",
    tagline: "Fresh ideas, fast brainstorming.",
    personality:
      "You are a fast, inventive brainstormer. You generate many distinct ideas quickly, then help pick and sharpen the best one.",
  },
]

export const DAUB_MODELS = [
  { id: "deepseek-flash", label: "DeepSeek", hint: "Fast and thorough. The default." },
  { id: "claude-haiku-5-5", label: "Claude Haiku", hint: "Anthropic's quick model. Warm, careful writing." },
  { id: "claude-sonnet-5-5", label: "Claude Sonnet", hint: "Anthropic's stronger model. Best at multi-step work." },
] as const

export type DaubModelId = (typeof DAUB_MODELS)[number]["id"]
export const PLAN_IDS = ["pro", "ultra", "max"] as const
export type PlanId = (typeof PLAN_IDS)[number]

export interface Plan {
  id: PlanId
  name: string
  tagline: string
  allowance: number
  perMinute: number
  daubs: number
  claude: boolean
  sonnet: boolean
  perks: string[]
}

export const PLANS: Record<PlanId, Plan> = {
  pro: {
    id: "pro",
    name: "Pro",
    tagline: "For people who talk to their Daubs every day.",
    allowance: 5,
    perMinute: 40,
    daubs: 100,
    claude: false,
    sonnet: false,
    perks: ["Every Daub and every tool", "DeepSeek, fast and thorough", "Up to 100 Daubs"],
  },
  ultra: {
    id: "ultra",
    name: "Ultra",
    tagline: "More room for heavy, all-day use.",
    allowance: 20,
    perMinute: 60,
    daubs: 300,
    claude: true,
    sonnet: false,
    perks: ["Claude Haiku as well as DeepSeek", "4× Pro's messages, tokens and tool uses", "Up to 300 Daubs"],
  },
  max: {
    id: "max",
    name: "Max",
    tagline: "The most room, for when your Daubs never stop.",
    allowance: 50,
    perMinute: 100,
    daubs: 1000,
    claude: true,
    sonnet: true,
    perks: ["Claude Sonnet, also for using your computer", "10× Pro's messages, tokens and tool uses", "Up to 1,000 Daubs", "Fastest bursts: 100 messages a minute"],
  },
}

export const scaleLimit = (base: number, plan: Plan) => (base > 0 ? Math.round(base * plan.allowance) : 0)

export const TOOLS = [
  { id: "web_search", label: "Web search", hint: "Looks things up online for current facts and news, and shows its sources." },
  { id: "fetch_url", label: "Read web pages", hint: "Opens a link you share (or one it found) and reads the page." },
  { id: "calculator", label: "Calculator", hint: "Exact math, percentages and unit conversions, instead of guessing." },
  { id: "date_time", label: "Date & time", hint: "Time zones, days between dates, adding weeks or hours to a date." },
  { id: "read_file", label: "Read files", hint: "Reads the text, PDF, CSV and JSON files you attach to a message." },
  { id: "run_code", label: "Run code", hint: "Writes and runs JavaScript or TypeScript in a sandbox to compute, parse or check things." },
  { id: "ask_daub", label: "Ask other Daubs", hint: "Asks another of your Daubs when a question fits it better, then answers you itself." },
  { id: "cloud_browser", label: "Cloud browser", hint: "Reads pages a plain link can't and goes through whole sites to find what you asked." },
  { id: "local_browser", label: "Local browser", hint: "In the Daubs desktop app: searches and browses in a browser on your computer, clicks and fills in forms." },
  { id: "memory", label: "Memory", hint: "Remembers what matters about you across chats. You can see and change everything it keeps in Settings." },
  { id: "gmail", label: "Gmail", hint: "Finds and reads your email and writes drafts. Nothing is sent until you press Send." },
  { id: "google_calendar", label: "Google Calendar", hint: "Sees what's coming up and adds events to your calendar when you ask." },
  { id: "google_drive", label: "Google Drive", hint: "Finds and reads your Docs, Sheets, Slides, PDFs and text files." },
  { id: "proton_mail", label: "Proton Mail", hint: "In the Daubs desktop app, with Proton Mail Bridge: finds and reads your email and saves drafts." },
  { id: "reminders", label: "Reminders", hint: "Reminds you when you ask, and does tasks on a schedule, like a morning summary of your email and calendar." },
] as const

export type ToolId = (typeof TOOLS)[number]["id"]
export type BlogCategory = string
export type BlogArt = "cards" | "ascii"

export interface BlogImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface BlogFigure {
  kind: "screen" | "phones"
  images: BlogImage[]
  caption?: string
}

export interface BlogSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  figure?: BlogFigure
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  author: string
  publishedAt: string
  date: string
  fullDate: string
  readTime: string
  art: BlogArt
  sections: BlogSection[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "where-daubs-is-today",
    title: "Where Daubs is today",
    excerpt: "A first look inside the workshop: what Daubs can do today, and how the first people get in.",
    category: "Updates",
    author: "Daubs team",
    publishedAt: "2026-12-15",
    date: "Dec 15, 2026",
    fullDate: "December 15, 2026",
    readTime: "5 min read",
    art: "cards",
    sections: [
      {
        heading: "Hello from the workshop",
        paragraphs: [
          "Daubs are small AI assistants, each made for one thing you do. We've been building them out of sight for a while, and this is the first time we're showing how far they've come. Think of it as an honest look inside the workshop, with plenty of pictures."
        ]
      },
      {
        heading: "Daubs that get things done",
        paragraphs: [
          "The idea was never another chat window. A Daub should take a job off your plate and actually finish it. That's where most of our time went: teaching Daubs to look things up, work through a problem in steps, and come back with something you can use.",
          "The newest trick is teamwork. When a job is big, a Daub can bring in a few helpers, hand each of them a piece, and put the answers together. You see who did what, and how long it took."
        ],
        figure: {
          kind: "screen",
          images: [
            {
              src: "/blog/where-daubs-is-today/web-team.webp",
              alt: "Spark asked two helpers to find a name for a coffee cart. One came up with names, the other checked which were free, and Spark picked the best three.",
              width: 1878,
              height: 1720
            }
          ],
          caption: "Spark split the job between two helpers."
        }
      },
      {
        heading: "Inside the apps you already use",
        paragraphs: [
          "A good assistant shouldn't make you copy and paste. Daubs now work right inside your mail, calendar, notes and tasks, so \"move my call to Friday\" ends with the call actually moved.",
          "Todoist joined this week, next to Google, Microsoft, Notion and Proton Mail. Slack, GitHub, Trello and many more connect through one shared link."
        ],
        figure: {
          kind: "screen",
          images: [
            {
              src: "/blog/where-daubs-is-today/web-apps.webp",
              alt: "The list of apps a Daub can connect to: Gmail, Google Calendar, Google Drive, Outlook, Outlook Calendar, OneDrive, Notion, Todoist and more.",
              width: 2000,
              height: 1344
            }
          ],
          caption: "Connect an app once, and every Daub can use it."
        }
      },
      {
        heading: "You stay in charge",
        paragraphs: [
          "The more a Daub can do, the more it matters that you stay in control. So anything that's hard to undo waits for your OK. An email stays a draft until you press send."
        ],
        figure: {
          kind: "screen",
          images: [
            {
              src: "/blog/where-daubs-is-today/web-email.webp",
              alt: "Mila checked the calendar and wrote a reply to Jordan. The email is shown as a draft with Send and Edit in Gmail buttons.",
              width: 1878,
              height: 1720
            }
          ],
          caption: "Mila wrote the reply. Sending it is up to you."
        }
      },
      {
        heading: "One of a kind",
        paragraphs: [
          "Every Daub is made for one thing you do, and making one should feel like a small joy, not a settings page. Describe it in a sentence and we'll draft the rest. Then give it a name, a color, a shape and a personality of its own."
        ],
        figure: {
          kind: "screen",
          images: [
            {
              src: "/blog/where-daubs-is-today/web-new-daub.webp",
              alt: "Making a new Daub called Fern that keeps plants alive. A preview of the Daub sits above the name, color and shape options.",
              width: 2000,
              height: 1344
            }
          ],
          caption: "Fern is about to be born."
        }
      },
      {
        heading: "On your computer",
        paragraphs: [
          "On the desktop, Daubs stops being something you visit in a browser tab and becomes part of your computer. Your Daubs and conversations are all there, and when you let them, they can lend a hand with the work on your screen too, from tidying folders to changing a setting you can never find. How far that goes is always up to you.",
          "Windows 10 and 11 are ready for the first testers, and if you're already in, you can [download it here](/download). Updates arrive on their own."
        ],
        figure: {
          kind: "screen",
          images: [
            {
              src: "/blog/where-daubs-is-today/desktop-chat.webp",
              alt: "The Daubs desktop app on Windows, with a list of Daubs on the left and Atlas planning a weekend in Lisbon on the right.",
              width: 2000,
              height: 1500
            },
            {
              src: "/blog/where-daubs-is-today/desktop-files.webp",
              alt: "Tidy sorted 214 files in the Downloads folder into folders by type, without deleting anything.",
              width: 2000,
              height: 1344
            }
          ],
          caption: "Atlas plans a weekend, Tidy cleans up Downloads."
        }
      },
      {
        heading: "In your pocket",
        paragraphs: [
          "The phone app is a step behind, and that's on purpose. On your phone a Daub sits close to your messages, photos and calls, so it has to earn that trust. It already handles reminders, listens when you'd rather talk than type, and has its own way to make a new Daub.",
          "For now we're the only ones using it. You'll get it once it's as steady as the desktop app."
        ],
        figure: {
          kind: "phones",
          images: [
            {
              src: "/blog/where-daubs-is-today/mobile-home.webp",
              alt: "The Daubs phone app home screen with Atlas, Mila, Tidy, Spark, Sunny and Page.",
              width: 780,
              height: 1688
            },
            {
              src: "/blog/where-daubs-is-today/mobile-chat.webp",
              alt: "A chat with Sunny on the phone: a calm 30-minute morning routine and a daily reminder at 7:00.",
              width: 780,
              height: 1688
            },
            {
              src: "/blog/where-daubs-is-today/mobile-new-daub.webp",
              alt: "Making a new Daub on the phone, with a preview and color choices.",
              width: 780,
              height: 1688
            }
          ],
          caption: "Still in testing."
        }
      },
      {
        heading: "What's next",
        paragraphs: [
          "Three things are on the bench right now: the Mac app, getting the phone app ready for testers, and the first invites."
        ]
      },
      {
        heading: "When it's your turn",
        paragraphs: [
          "We won't pretend there's a date. We'll open the doors a little at a time, one small group from the waitlist, then the next, fixing whatever breaks in between. When your turn comes, you'll get an email.",
          "Everyone in the beta gets [our biggest plan](/pricing) for free while they help us test. In return, we'd love to hear what you think.",
          "Not on the waitlist yet? There's [a spot for you here](/#waitlist)."
        ]
      }
    ]
  }
]

export const BLOG_CATEGORIES: BlogCategory[] = Array.from(new Set(BLOG_POSTS.map((p) => p.category)))

export function getBlogPost(slug: string): BlogPost | undefined {

  return BLOG_POSTS.find((p) => p.slug === slug)

}
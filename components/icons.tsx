import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  Book02Icon,
  Dumbbell01Icon,
  PencilEdit02Icon,
  PlayIcon,
  ArrowRight02Icon,
  CrownIcon,
  FlashIcon,
  InformationCircleIcon,
  LinkSquare02Icon,
  MinusSignIcon,
  StarIcon,
  Brain02Icon,
  BrowserIcon,
  CalculatorIcon,
  Calendar03Icon,
  CalendarAdd01Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  TiktokIcon,
  ComputerIcon,
  CopyIcon,
  Delete02Icon,
  Download04Icon,
  File01Icon,
  Folder01Icon,
  Globe02Icon,
  Link04Icon,
  Mail01Icon,
  Menu01Icon,
  MessageMultiple01Icon,
  SparklesIcon,
  Moon02Icon,
  PlusSignIcon,
  RssIcon,
  Search01Icon,
  SourceCodeSquareIcon,
  SquareLock02Icon,
  Sun03Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { Icon, type IconData, type IconProps } from "./icon"

export type AppIcon = (props: Omit<IconProps, "icon">) => React.JSX.Element

const make = (data: unknown, name: string): AppIcon => {

  const C = (props: Omit<IconProps, "icon">) => <Icon icon={data as IconData} {...props} />
  C.displayName = name
  return C

}

export const ArrowRight = make(ArrowRight02Icon, "ArrowRight")
export const ChevronDown = make(ArrowDown01Icon, "ChevronDown")
export const Menu = make(Menu01Icon, "Menu")
export const Close = make(Cancel01Icon, "Close")
export const Plus = make(PlusSignIcon, "Plus")
export const Check = make(Tick02Icon, "Check")
export const ChevronRight = make(ArrowRight01Icon, "ChevronRight")
export const Minus = make(MinusSignIcon, "Minus")
export const Info = make(InformationCircleIcon, "Info")
export const ExternalLink = make(LinkSquare02Icon, "ExternalLink")
export const Zap = make(FlashIcon, "Zap")
export const Star = make(StarIcon, "Star")
export const Crown = make(CrownIcon, "Crown")
export const Play = make(PlayIcon, "Play")
export const Book = make(Book02Icon, "Book")
export const Dumbbell = make(Dumbbell01Icon, "Dumbbell")
export const Pen = make(PencilEdit02Icon, "Pen")
export const Search = make(Search01Icon, "Search")
export const CircleCheck = make(CheckmarkCircle02Icon, "CircleCheck")
export const Sun = make(Sun03Icon, "Sun")
export const Moon = make(Moon02Icon, "Moon")
export const Lock = make(SquareLock02Icon, "Lock")
export const Copy = make(CopyIcon, "Copy")
export const Download = make(Download04Icon, "Download")
export const Trash2 = make(Delete02Icon, "Trash2")
export const Globe = make(Globe02Icon, "Globe")
export const LinkIcon = make(Link04Icon, "LinkIcon")
export const Calculator = make(CalculatorIcon, "Calculator")
export const Calendar = make(Calendar03Icon, "Calendar")
export const FileIcon = make(File01Icon, "FileIcon")
export const Code = make(SourceCodeSquareIcon, "Code")
export const AskDaub = make(MessageMultiple01Icon, "AskDaub")
export const BrowserWindow = make(BrowserIcon, "BrowserWindow")
export const Monitor = make(ComputerIcon, "Monitor")
export const Brain = make(Brain02Icon, "Brain")
export const Mail = make(Mail01Icon, "Mail")
export const CalendarAdd = make(CalendarAdd01Icon, "CalendarAdd")
export const Folder = make(Folder01Icon, "Folder")
export const Rss = make(RssIcon, "Rss")

export const TikTok = make(TiktokIcon, "TikTok")

export const HERO_GLYPHS = [
  SparklesIcon,
  Search01Icon,
  Globe02Icon,
  SourceCodeSquareIcon,
  Calendar03Icon,
  File01Icon,
] as unknown as IconData[]
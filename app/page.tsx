import { Control } from "@/components/sections/control"
import { Faq } from "@/components/sections/faq"
import { FinalCta } from "@/components/sections/finalCta"
import { Hero } from "@/components/sections/hero"
import { Jobs } from "@/components/sections/jobs"
import { Parade } from "@/components/sections/parade"
import { Pricing } from "@/components/sections/pricing"
import { Tools } from "@/components/sections/tools"
import { Video } from "@/components/sections/video"

export default function Home() {

  return (
    <>
      <Hero />
      <Parade />
      <Video />
      <Jobs />
      <Tools />
      <Control />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  )
}
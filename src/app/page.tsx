import { portfolioConfig } from "../../config/portfolio.config";
import { ArchiveStrip } from "@/components/home/ArchiveStrip";
import { Capabilities } from "@/components/home/Capabilities";
import { Career } from "@/components/home/Career";
import { Featured } from "@/components/home/Featured";
import { Hero } from "@/components/home/Hero";
import { Outcomes } from "@/components/home/Outcomes";
import { ProcessWave } from "@/components/home/ProcessWave";
import { StoreRail } from "@/components/home/StoreRail";
import { SystemCore } from "@/components/home/SystemCore";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoreRail />
      <Featured />
      <Outcomes />
      <Capabilities />
      <SystemCore />
      <ArchiveStrip />
      {portfolioConfig.sections.enableProcess && <ProcessWave />}
      <Career />
    </>
  );
}

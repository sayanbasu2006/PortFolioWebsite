import { ArenaOfIntellect } from "@/components/arena/ArenaOfIntellect";
import { BeyondThePalace } from "@/components/closing/BeyondThePalace";
import { PalaceFooter } from "@/components/closing/PalaceFooter";
import { RoyalCorrespondence } from "@/components/closing/RoyalCorrespondence";
import { HallOfCreations } from "@/components/gallery/HallOfCreations";
import { HallOfHonours } from "@/components/honours/HallOfHonours";
import { RoyalLibrary } from "@/components/library/RoyalLibrary";
import { PalaceEntrance } from "@/components/palace/PalaceEntrance";
import { ResearchChamber } from "@/components/research/ResearchChamber";

export default function Home() {
  return <>
    <noscript><link rel="stylesheet" href="/assets/palace-static.css" /></noscript>
    <PalaceEntrance>
      <HallOfCreations />
      <RoyalLibrary />
      <ResearchChamber />
      <HallOfHonours />
      <ArenaOfIntellect />
      <BeyondThePalace />
      <RoyalCorrespondence />
      <PalaceFooter />
    </PalaceEntrance>
  </>;
}

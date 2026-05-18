import React from "react";
import { Navigation } from "../components/sections/Navigation";
import { Hero } from "../components/sections/Hero";
import { CategoryBar } from "../components/sections/CategoryBar";
import { Difference } from "../components/sections/Difference";
import { ChooseStyle } from "../components/sections/ChooseStyle";
import { WhatsIncluded } from "../components/sections/WhatsIncluded";
import { Reviews } from "../components/sections/Reviews";
import { MoreLove } from "../components/sections/MoreLove";
import { HowItWorks } from "../components/sections/HowItWorks";
import { QA } from "../components/sections/QA";
import { FinalCTA } from "../components/sections/FinalCTA";
import { Footer } from "../components/sections/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <CategoryBar />
        <Difference />
        <ChooseStyle />
        <WhatsIncluded />
        <Reviews />
        <MoreLove />
        <HowItWorks />
        <QA />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

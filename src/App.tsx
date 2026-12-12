/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { BookInside } from "./components/BookInside";
import { PracticalTips } from "./components/PracticalTips";
import { WhatYouReceive } from "./components/WhatYouReceive";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";
import { StickyButton } from "./components/StickyButton";

export default function App() {
  return (
      <div className="min-h-screen bg-[#fafdfb] antialiased selection:bg-brand-tint selection:text-brand-dark flex flex-col justify-between" id="landing-page-root">
        {/* Main page content container */}
        <div>

          {/* Site Navigation */}
          <Header />

          {/* Content sections stack */}
          <main>
            {/* Sec 1: Welcome & Hero */}
            <Hero />

            {/* Sec 2: Key Value Benefits */}
            <Benefits />


            {/* Sec 3: Content Index Details */}
            <BookInside />

            {/* Sec 4: Practical Lifestyle Habits */}
            <PracticalTips />


            {/* Sec 5.5: Deliverology breakdown of what reader receives */}
            <WhatYouReceive />


            {/* Sec 7: Financial savings tool & Final Sales Action Card */}
            <Pricing />
          </main>
        </div>

        {/* Closing Footer with disclaimers */}
        <Footer />

        
        {/* Fixed bottom navigation drawer specifically on mobile */}
        <StickyButton />
      </div>
  );
}

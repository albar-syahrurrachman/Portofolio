"use client";

import Particles from "@/components/Particles";

export default function AppOverlays() {
  return (
    <>
      <Particles
        className="fixed inset-0 -z-10 pointer-events-none"
        quantity={40}
      />
    </>
  );
}

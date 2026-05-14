import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { HeroFrameSequence } from "@/components/site/HeroFrameSequence";
import { Collection } from "@/components/site/Collection";
import { Story } from "@/components/site/Story";
import { Craft } from "@/components/site/Craft";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div id="top" className="relative bg-background">
      <Navbar />
      <HeroFrameSequence />
      <Collection />
      <Story />
      <Craft />
      <Footer />
    </div>
  );
}

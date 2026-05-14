import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { HeroFrameSequence } from "@/components/site/HeroFrameSequence";
import { Marquee } from "@/components/site/Marquee";
import { Collection } from "@/components/site/Collection";
import { Notes } from "@/components/site/Notes";
import { Quote } from "@/components/site/Quote";
import { Story } from "@/components/site/Story";
import { Craft } from "@/components/site/Craft";
import { Press } from "@/components/site/Press";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div id="top" className="relative bg-background">
      <Navbar />
      <HeroFrameSequence />
      <Marquee />
      <Collection />
      <Notes />
      <Quote />
      <Story />
      <Craft />
      <Press />
      <Footer />
    </div>
  );
}

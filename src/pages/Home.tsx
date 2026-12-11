import { useState } from "react";
import Header from "@/components/Header";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import WorkList from "@/components/WorkList";
import About from "@/components/About";
import Contact from "@/components/Contact";

const KEY = "preloader-played";

const hasPlayed = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

const shouldSkip = () => hasPlayed() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(() => !shouldSkip());
  const [ready, setReady] = useState(() => shouldSkip());

  const handleDone = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* 저장소를 못 쓰는 환경이면 무시 */
    }
    setShowPreloader(false);
  };

  return (
    <>
      {showPreloader && <Preloader onExit={() => setReady(true)} onDone={handleDone} />}
      <Header isLoaded={ready} />
      <main>
        <Hero ready={ready} />
        <WorkList />
        <About />
        <Contact />
      </main>
    </>
  );
}
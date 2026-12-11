import { useState } from "react";
import Header from "@/components/Header";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import WorkList from "@/components/WorkList";
import About from "@/components/About";
import Contact from "@/components/Contact";
// import { useLenis } from '@/hooks/useLenis';

// 새로고침 전까지는 다른 페이지를 다녀와도 프리로더를 다시 보여주지 않음
let preloaderPlayed = false;

const shouldSkip = () => preloaderPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Home() {
  // useLenis();
  const [showPreloader, setShowPreloader] = useState(() => !shouldSkip());
  const [ready, setReady] = useState(() => shouldSkip());

  const handleDone = () => {
    preloaderPlayed = true;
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

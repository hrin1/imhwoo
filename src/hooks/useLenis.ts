import { useEffect, useRef } from "react";
import Lenis, { type LenisOptions } from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useLenis = (options?: LenisOptions) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // 모션 최소화 설정 사용자는 네이티브 스크롤 유지
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
      ...options,
    });
    lenisRef.current = lenis;

    // Lenis 스크롤 → ScrollTrigger 동기화
    lenis.on("scroll", ScrollTrigger.update);

    // GSAP ticker로 raf 일원화 (gsap 시간은 초 단위)
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return lenisRef;
};

export default useLenis;

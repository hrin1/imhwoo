import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "./Preloader.module.scss";

interface Props {
  onExit: () => void; // 막이 걷히기 시작하는 순간 (Hero 인트로 시작)
  onDone: () => void; // 완전히 끝난 뒤 (언마운트)
}

const WORD = "PORTFOLIO"; // 화면 폭에 맞춰 자동으로 크기가 조정됨
const MIN_TIME = 3.2; // 로딩 연출의 최소 시간(초)
const YEAR = new Date().getFullYear();

export default function Preloader({ onExit, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  // 콜백은 ref로 들고 있어서 useGSAP가 다시 실행되지 않게 함
  const cb = useRef({ onExit, onDone });
  cb.current = { onExit, onDone };

  useGSAP(
    (_, contextSafe) => {
      const safe = contextSafe!;
      const q = gsap.utils.selector(root);
      const letters = q("[data-letter]");
      const chrome = q("[data-chrome]");
      let alive = true;

      document.body.style.overflow = "hidden";

      // 단어가 화면 폭을 꽉 채우도록 글자 크기 맞춤 (높이는 화면의 42%까지)
      const fit = () => {
        const w = word.current;
        const st = stage.current;
        // 단어가 화면 폭에 맞게 자동으로 크기 조정
        const fit = () => {
          const w = word.current;
          const st = stage.current;

          if (!w || !st) return;

          // 실제 글자 너비를 측정하기 위한 초기 크기
          w.style.fontSize = "100px";
          w.style.width = "max-content";
          w.style.whiteSpace = "nowrap";

          const textWidth = w.getBoundingClientRect().width;
          const availableWidth = st.clientWidth * 0.94;

          // 가로 및 세로 기준으로 최종 글자 크기 계산
          const widthRatio = availableWidth / textWidth;
          const heightLimit = window.innerHeight * 0.42;

          const size = Math.min(100 * widthRatio, heightLimit);

          w.style.fontSize = `${size}px`;
        };
      };
      fit();
      document.fonts.ready.then(() => alive && fit());
      window.addEventListener("resize", fit);

      gsap.set(letters, { yPercent: 110 });
      gsap.set(root.current, { clipPath: "inset(0% 0% 0% 0%)" });

      // 글자는 진행률이 자기 몫에 도달하면 마스크 아래에서 올라옴
      const shown = new Set<number>();
      const progress = { v: 0 };
      const render = () => {
        const v = progress.v;
        if (num.current) num.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
        letters.forEach((el, i) => {
          if (!shown.has(i) && v >= ((i + 1) / letters.length) * 100 - 0.001) {
            shown.add(i);
            gsap.to(el, { yPercent: 0, duration: 1.1, ease: "expo.out" });
          }
        });
      };

      // 실제 로딩(폰트, 리소스)이 끝나기 전에는 90%에서 대기
      const loaded = new Promise<void>((resolve) => {
        const done = () => document.fonts.ready.then(() => resolve());
        if (document.readyState === "complete") done();
        else window.addEventListener("load", done, { once: true });
      });

      // 글자가 위로 빠지고(stagger) → 막이 아래에서부터 걷힘
      const exit = safe(() => {
        gsap
          .timeline({
            onComplete: () => {
              document.body.style.overflow = "";
              ScrollTrigger.refresh();
              cb.current.onDone();
            },
          })
          .to(chrome, { opacity: 0, duration: 0.4, ease: "power2.out" }, 0.5)
          .to(letters, { yPercent: -110, duration: 0.8, ease: "expo.inOut", stagger: 0.05 }, 0.5)
          .add(() => cb.current.onExit(), 1.3)
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, 1.3);
      });

      const finish = safe(() => {
        gsap.to(progress, {
          v: 100,
          duration: MIN_TIME * 0.25,
          ease: "power2.out",
          onUpdate: render,
          onComplete: exit,
        });
      });

      gsap.to(progress, {
        v: 90,
        duration: MIN_TIME * 0.75,
        ease: "power2.inOut",
        onUpdate: render,
        onComplete: () => {
          loaded.then(() => alive && finish());
        },
      });

      return () => {
        alive = false;
        window.removeEventListener("resize", fit);
        document.body.style.overflow = "";
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.preloader} role="status" aria-label="로딩 중">
      <header className={s.top} data-chrome>
        <span>Nam Hyunwoo</span>
        <span>Portfolio {YEAR}</span>
      </header>

      <div ref={stage} className={s.stage}>
        <div ref={word} className={s.word} aria-hidden="true">
          {[...WORD].map((c, i) => (
            <span key={i} className={s.mask}>
              <span className={s.letter} data-letter>
                {c}
              </span>
            </span>
          ))}
        </div>
      </div>

      <footer className={s.foot} data-chrome>
        <span className={s.label}>Loading</span>
        <span className={s.track}>
          <span ref={bar} className={s.fill} />
        </span>
        <span ref={num} className={s.count}>
          000
        </span>
      </footer>
    </div>
  );
}

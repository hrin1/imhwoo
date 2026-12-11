import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import s from "./Preloader.module.scss";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Props {
  onExit: () => void; // 막이 올라가기 시작하는 순간 (Hero 인트로 시작)
  onDone: () => void; // 완전히 끝난 뒤 (언마운트)
}

export default function Preloader({ onExit, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useGSAP(
    () => {
      document.body.style.overflow = "hidden";
      const counter = { v: 0 };

      gsap
        .timeline({
          onComplete: () => {
            document.body.style.overflow = "";
            ScrollTrigger.refresh();
            onDone();
          },
        })
        .to(counter, {
          v: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => setCount(Math.round(counter.v)),
        })
        .to(`.${s.inner}`, { opacity: 0, y: -16, duration: 0.3 }, "+=0.15")
        .add(onExit)
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<");

      return () => {
        document.body.style.overflow = "";
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.preloader} role="status" aria-label="로딩 중">
      <p className={`${s.inner} ${s.name}`}>Nam Hyunwoo — Portfolio</p>
      <p className={`${s.inner} ${s.count}`}>{String(count).padStart(3, "0")}</p>
    </div>
  );
}

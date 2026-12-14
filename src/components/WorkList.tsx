import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { works } from "@/data/works";
import s from "./WorkList.module.scss";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");

export default function WorkList() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // PC에서만 핀 고정 패럴랙스 적용
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        const frames = q("[data-frame]");
        const imgs = q("[data-img]");
        const infos = q("[data-info]");
        const n = frames.length;

        if (n < 2) return;

        gsap.set(frames.slice(1), { clipPath: "inset(100% 0 0 0)" });
        gsap.set(imgs.slice(1), { yPercent: 8 });
        gsap.set(infos.slice(1), { autoAlpha: 0, y: 48 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: `+=${(n - 1) * 100}%`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              setActive(Math.round(self.progress * (n - 1)));
            },
          },
        });

        tl.to(bar.current, { scaleX: 1, duration: n - 1 }, 0);

        for (let i = 1; i < n; i++) {
          const t = i - 1;

          tl.to(frames[i], { clipPath: "inset(0% 0 0 0)", ease: "power2.inOut", duration: 1 }, t)
            .to(imgs[i], { yPercent: 0, duration: 1 }, t)
            .to(imgs[i - 1], { yPercent: -8, duration: 1 }, t)
            .to(infos[i - 1], { autoAlpha: 0, y: -48, duration: 0.4 }, t)
            .to(infos[i], { autoAlpha: 1, y: 0, duration: 0.4 }, t + 0.6);
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="works" ref={root} className={s.section}>
      <div className={s.head}>
        <h2 className={s.heading}>Works</h2>
        <span className={s.total}>{pad(works.length)} projects</span>
        <span ref={bar} className={s.progress} aria-hidden="true" />
      </div>

      <div className={s.body}>
        {works.map((w, i) => (
          <Link
            key={w.slug}
            to={`/works/${w.slug}`}
            className={`${s.panel} ${i === active ? s.live : ""}`}
            data-cursor="view"
          >
            <div className={s.frame} data-frame>
              <img src={w.images?.[0] ?? w.thumb} alt={`${w.title} 프로젝트 대표 이미지`} className={s.img} data-img />
            </div>

            <div className={s.info} data-info>
              <span className={s.no}>
                {pad(i + 1)} / {pad(works.length)}
              </span>
              <h3 className={s.title}>{w.title}</h3>
              {w.overview && (
                <p className={s.overview}>
                  {w.overview.split(/(?<=\.)\s+/).map((sentence) => (
                    <span key={sentence}>{sentence}</span>
                  ))}
                </p>
              )}
              <p className={s.meta}>
                <span>{w.desc}</span>
                <span>{w.year}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

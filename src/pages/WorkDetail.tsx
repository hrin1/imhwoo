import { useRef } from "react";
import { useParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { works, type Work } from "@/data/works";
import { TransitionLink } from "@/components/PageTransition";
import s from "./WorkDetail.module.scss";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// works.ts의 Work에 아직 없는 선택 필드. Work에 추가하면 이 타입은 삭제해도 됨
type WorkView = Work & {
  overview?: string;
  images?: string[];
};

const pad = (n: number) => String(n).padStart(2, "0");

// 다음 프로젝트로 이동할 때 컴포넌트를 새로 마운트해서 애니메이션을 처음부터 재생
export default function WorkDetail() {
  const { slug } = useParams();
  return <Detail key={slug} slug={slug} />;
}

function Detail({ slug }: { slug?: string }) {
  const root = useRef<HTMLElement>(null);
  const index = works.findIndex((w) => w.slug === slug);
  const work: WorkView | undefined = works[index];
  const next = works[(index + 1) % works.length];

  useGSAP(
    () => {
      if (!work) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);

        // 전환 막이 걷히기 시작하는 시점(약 0.8초)에 맞춰 인트로 시작
        gsap.from(q("[data-title]"), { yPercent: 110, duration: 1.2, ease: "expo.out", delay: 0.8 });
        gsap.from(q("[data-fade]"), {
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          delay: 1.0,
        });
        gsap.from(q("[data-frame]"), { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "expo.inOut", delay: 1.1 });

        // 대표 이미지 패럴랙스
        q("[data-parallax]").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.09 },
            {
              yPercent: 4,
              scale: 1.09,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // 아래 섹션은 화면에 들어올 때 순서대로 등장
        const items = q("[data-reveal]");
        gsap.set(items, { y: 40, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.1 }),
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  if (!work) {
    return (
      <main className={s.notFound}>
        <p>프로젝트를 찾을 수 없습니다.</p>
        <TransitionLink to="/" className={s.visit}>
          ← Back to home
        </TransitionLink>
      </main>
    );
  }

  const meta = [
    ["Year", String(work.year)],
    ["Category", work.category],
    ["Period", work.period],
    ["Role", work.role],
  ];

  return (
    <main ref={root} className={s.page}>
      <div className={s.bar}>
        <TransitionLink to="/" className={s.logo}>
          nhw
        </TransitionLink>
        <TransitionLink to="/#works" className={s.back}>
          ← Back
        </TransitionLink>
      </div>

      <header className={s.hero}>
        <p className={s.no} data-fade>
          {pad(index + 1)} / {pad(works.length)}
        </p>
        <h1 className={s.title}>
          <span className={s.mask}>
            <span data-title>{work.title}</span>
          </span>
        </h1>
        <p className={s.desc} data-fade>
          {work.desc}
        </p>
        {work.url ? (
          <a href={work.url} className={s.link} target="_blank" rel="noreferrer" data-fade>
            사이트 바로가기
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
        ) : (
          work.linkNote && (
            <p className={s.linkNote} data-fade>
              {work.linkNote}
            </p>
          )
        )}
      </header>

      <dl className={s.meta}>
        {meta.map(([k, v]) => (
          <div key={k} className={s.metaItem} data-fade>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <div className={s.frame} data-frame>
        <img src={work.thumb} alt={`${work.title} 대표 이미지`} className={s.img} data-parallax />
      </div>

      <section className={s.section}>
        <h2 className={s.label} data-reveal>
          Overview
        </h2>
        <p className={s.lead} data-reveal>
          {work.overview ?? work.desc}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.label} data-reveal>
          Stack
        </h2>
        <ul className={s.tags}>
          {work.stack.map((t) => (
            <li key={t} data-reveal>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {work.images && work.images.length > 0 && (
        <section className={s.section}>
          <h2 className={s.label} data-reveal>
            Detail
          </h2>
          <div className={s.shots}>
            {work.images.map((src, i) => (
              <figure key={src} className={s.shot} data-reveal>
                <img src={src} alt={`${work.title} 화면 ${i + 1}`} width={1920} height={1080} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>
      )}

      <TransitionLink to={`/works/${next.slug}`} label={next.title} className={s.next} data-cursor="view">
        <span className={s.nextLabel}>Next project</span>
        <span className={s.nextTitle}>{next.title}</span>
        <span className={s.nextMeta}>{next.desc}</span>
      </TransitionLink>
    </main>
  );
}

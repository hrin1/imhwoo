import { Fragment, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import s from './About.module.scss';

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  '디자인에서 멈추지 않고 구현까지 직접 합니다. Figma로 설계하고, HTML · SCSS · JavaScript · React로 실제 서비스에 올라가는 화면을 만듭니다. 스크롤과 호버, 전환 같은 작은 움직임에도 이유가 있어야 한다고 생각하며, 브랜드의 성격이 인터랙션에서 자연스럽게 드러나도록 설계합니다.';

const SKILLS = [
  { label: 'Design', items: ['Figma', 'Illustrator', 'Photoshop'] },
  { label: 'Develop', items: ['HTML / CSS (SCSS)', 'JavaScript / TypeScript', 'React', 'jQuery'] },
  { label: 'Motion', items: ['GSAP', 'ScrollTrigger', 'Lenis'] },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        `.${s.word}`,
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className={s.section}>
      <div className={s.inner}>
        <h2 className={s.label}>(About)</h2>

        <div>
          <p ref={textRef} className={s.text}>
            {TEXT.split(' ').map((w, i) => (
              <Fragment key={i}>
                <span className={s.word}>{w}</span>{' '}
              </Fragment>
            ))}
          </p>

          <div className={s.skills}>
            {SKILLS.map((g) => (
              <div key={g.label}>
                <h3 className={s.skillLabel}>{g.label}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
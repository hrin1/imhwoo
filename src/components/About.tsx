import { Fragment, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import s from './About.module.scss';

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  '생각을 디자인하고 디자인을 화면으로 만듭니다.',
  '작은 차이가 전체적인 경험을 바꾼다고 믿습니다.',
  '디자인부터 퍼블리싱까지 아이디어가 실제 화면으로 완성되는 모든 과정을 고민합니다.',
  '새로운 시도를 즐기고 더 나은 결과를 위해 끊임없이 만들고 발전합니다.',
];

const SKILLS = [
  { label: 'Design', items: ['Figma', 'Illustrator', 'Photoshop'] },
  {
    label: 'Develop',
    items: ['HTML / CSS (SCSS)', 'Tailwind CSS', 'JavaScript / TypeScript', 'React', 'jQuery'],
  },
  { label: 'Motion', items: ['GSAP', 'ScrollTrigger', 'Lenis'] },
];

const words = (line: string) =>
  line.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className={s.word} data-word>
        {w}
      </span>{' '}
    </Fragment>
  ));

export default function About() {
  const root = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // 제목: visible. 이 왼쪽부터 선명해짐
      gsap.fromTo(
        '[data-fill]',
        { '--fill': '0%' },
        {
          '--fill': '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            end: 'top 35%',
            scrub: true,
          },
        },
      );

      // 본문: 단어가 순서대로 밝아짐
      gsap.fromTo(
        '[data-word]',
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

      // 스킬: 한 줄씩 올라옴
      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
        gsap.from(row, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 90%' },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className={s.section}>
      <h2 className={s.label}>(About)</h2>

      <div>
        <p ref={titleRef} className={s.headline} lang="en">
          I make ideas{' '}
          <span className={s.fill} data-fill>
            visible.
          </span>
        </p>

        <div ref={textRef} className={s.body}>
          <p className={s.lead}>
            {LINES.slice(0, 2).map((line) => (
              <span key={line} className={s.line}>
                {words(line)}
              </span>
            ))}
          </p>
          <p className={s.sub}>
            {LINES.slice(2).map((line) => (
              <span key={line} className={s.line}>
                {words(line)}
              </span>
            ))}
          </p>
        </div>

        <dl className={s.skills}>
          {SKILLS.map((g) => (
            <div key={g.label} className={s.row} data-row>
              <dt className={s.skillLabel}>{g.label}</dt>
              <dd>
                <ul className={s.items}>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
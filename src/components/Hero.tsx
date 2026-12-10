import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import HeroParticles from './HeroParticles';
import s from './Hero.module.scss';

const WORDS = ['EXPERIENCES', 'INTERFACES', 'CONNECTIONS', 'SOLUTIONS'];
const HOLD = 2.2; // 단어가 머무는 시간(초)
const ROLL = 0.8; // 단어가 바뀌는 시간(초)
const FIRST_ROLL = 2.6; // 인트로가 끝난 뒤 첫 롤링까지

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Chars({ text }: { text: string }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span key={i} className={s.char}>
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </>
  );
}

interface Props {
  ready: boolean;
}

export default function Hero({ ready }: Props) {
  const root = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const primed = useRef(false);
  const idx = useRef(0); // 현재 보이는 단어 번호

  // 1) 인트로: 프리로더 동안 숨겨 두었다가 ready가 되면 재생
  useGSAP(
    () => {
      if (reduced()) return;
      const chars = `.${s.char}`;
      const fades = `.${s.fade}`;

      if (!ready) {
        gsap.set(chars, { yPercent: 110 });
        gsap.set(fades, { y: 24, opacity: 0 });
        primed.current = true;
        return;
      }

      if (primed.current) {
        gsap.to(chars, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05 });
        gsap.to(fades, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.6 });
      } else {
        gsap.from(chars, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.05, delay: 0.2 });
        gsap.from(fades, { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.9 });
      }
    },
    { scope: root, dependencies: [ready] },
  );

  // 2) 롤링 슬롯 폭 맞추기 (폰트 로딩 · 리사이즈에도 대응)
  useGSAP(
    () => {
      const slot = slotRef.current;
      if (!slot) return;
      const words = Array.from(slot.children) as HTMLElement[];
      const fit = () => gsap.set(slot, { width: words[idx.current].offsetWidth });

      let dead = false;
      fit();
      document.fonts.ready.then(() => {
        if (!dead) fit();
      });
      window.addEventListener('resize', fit);

      return () => {
        dead = true;
        window.removeEventListener('resize', fit);
      };
    },
    { scope: root },
  );

  // 3) 단어 롤링 (모션 줄이기 설정이면 첫 단어만 고정)
  useGSAP(
    (_ctx, contextSafe) => {
      const slot = slotRef.current;
      if (!ready || !slot || reduced()) return;

      const words = Array.from(slot.children) as HTMLElement[];
      gsap.set(words.slice(1), { yPercent: 100, opacity: 1 });

      let dead = false;
      let wait: gsap.core.Tween | undefined;
      let tl: gsap.core.Timeline | undefined;

      const roll = contextSafe!(() => {
        if (dead) return;
        const from = words[idx.current];
        const nextIdx = (idx.current + 1) % words.length;
        const to = words[nextIdx];

        gsap.set(to, { yPercent: 100 });
        tl = gsap
          .timeline({
            onComplete: () => {
              idx.current = nextIdx;
              wait = gsap.delayedCall(HOLD, roll);
            },
          })
          .to(from, { yPercent: -100, duration: ROLL, ease: 'expo.inOut' }, 0)
          .to(to, { yPercent: 0, duration: ROLL, ease: 'expo.inOut' }, 0)
          .to(slot, { width: to.offsetWidth, duration: ROLL, ease: 'expo.inOut' }, 0);
      });

      wait = gsap.delayedCall(FIRST_ROLL, roll);

      return () => {
        dead = true;
        wait?.kill();
        tl?.kill();
      };
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} id="top" className={s.hero}>
      <HeroParticles className={s.canvas} />
      <h1
        className={s.title}
        aria-label="I design and build experiences, interfaces, connections and solutions."
      >
        <span className={s.line} aria-hidden="true">
          <Chars text="DESIGN" />
        </span>
        <span className={s.line} aria-hidden="true">
          <Chars text="& BUILD" />
        </span>
        <span className={s.line} aria-hidden="true">
          <span className={`${s.char} ${s.paren}`}>(</span>
          <span ref={slotRef} className={`${s.char} ${s.slot}`}>
            {WORDS.map((w) => (
              <span key={w} className={s.word}>
                {w}
              </span>
            ))}
          </span>
          <span className={`${s.char} ${s.paren}`}>)</span>
        </span>
      </h1>

      <div className={s.bottom}>
        <p className={`${s.role} ${s.fade}`}>Web Designer &amp; Publisher</p>
        <p className={`${s.meta} ${s.fade}`}>
          Nam Hyunwoo
          <br />
          Portfolio {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}

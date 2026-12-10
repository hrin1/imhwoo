import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import s from './CustomCursor.module.scss';

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<string | null>(null); // data-cursor="view" 위
  const [link, setLink] = useState(false); // 일반 a, button 위

  useGSAP(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;

    document.documentElement.classList.add('has-cursor');
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
    let shown = false;

    const onMove = (e: MouseEvent) => {
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.2 });
        shown = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const v = target?.closest<HTMLElement>('[data-cursor="view"]');
      setView(v ? (v.dataset.cursorLabel ?? 'VIEW') : null);
      setLink(!v && !!target?.closest('a, button'));
    };

    const onLeave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.2 });
      shown = false;
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  });

  return (
    <div
      ref={ref}
      className={`${s.cursor} ${link ? s.link : ''} ${view ? s.view : ''}`}
      aria-hidden="true"
    >
      <span className={s.label}>{view}</span>
    </div>
  );
}
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import s from './Contact.module.scss';

const EMAIL = 'imnhwoo@gmail.com';

export default function Contact() {
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  // 마그네틱: 고정된 wrapper에서 마우스를 읽고, 안쪽 버튼만 움직임
  useGSAP(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const area = wrap.current;
    const el = btn.current;
    if (!area || !el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

    const onMove = (e: MouseEvent) => {
      const r = area.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.25);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    area.addEventListener('mousemove', onMove);
    area.addEventListener('mouseleave', onLeave);
    return () => {
      area.removeEventListener('mousemove', onMove);
      area.removeEventListener('mouseleave', onLeave);
    };
  });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`; // 복사 권한이 없으면 메일 앱으로
    }
  };

  return (
    <section id="contact" className={s.section}>
      <div>
        <p className={s.label}>(Contact)</p>
        <h2 className={s.title}>
          Let&rsquo;s work
          <br />
          together<span className={s.dot}>.</span>
        </h2>
        <p className={s.lead}>
          작은 생각도 세심하게 다루고, 디자인과 기술 사이의 균형을 통해 진짜 사용자 경험을 완성합니다.
        </p>

        <div className={s.mail}>
          <div ref={wrap} className={s.magnet}>
            <button
              ref={btn}
              type="button"
              className={s.email}
              onClick={copy}
              data-cursor="view"
              data-cursor-label="COPY"
            >
              {EMAIL}
            </button>
          </div>
          <span className={s.status} role="status">
            {copied ? '이메일 주소를 복사했습니다' : '클릭하면 복사됩니다'}
          </span>
        </div>
      </div>

      <footer className={s.footer}>
        <span>© {new Date().getFullYear()} NAM HYUNWOO</span>
        <a href={`mailto:${EMAIL}`}>메일 보내기</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
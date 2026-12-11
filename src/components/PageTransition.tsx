import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTop, scrollToTarget } from "@/hooks/useLenis";
import s from "./PageTransition.module.scss";

type Go = (to: string, label?: string) => void;

const Ctx = createContext<Go>(() => {});
export const usePageTransition = () => useContext(Ctx);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const cover = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const busy = useRef(false);
  const prevPath = useRef(pathname);

  useLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (hash) {
      scrollToTarget(hash);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        scrollToTarget(hash);
      });
    } else {
      scrollToTop();
    }
  }, [pathname, hash]);

  const go = useCallback<Go>(
    (to, label = "") => {
      if (busy.current || to === pathname) return;

      const el = cover.current;
      const tx = text.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce || !el || !tx) {
        navigate(to);
        return;
      }

      busy.current = true;
      tx.textContent = label;

      gsap
        .timeline({ onComplete: () => (busy.current = false) })
        // 1) 막이 아래에서 올라와 화면을 덮음
        .set(el, { visibility: "visible", yPercent: 100 })
        .set(tx, { opacity: 0, y: 24 })
        .to(el, { yPercent: 0, duration: 0.8, ease: "expo.inOut" })
        .to(tx, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, "-=0.35")
        // 2) 덮인 상태에서 라우트 교체 (스크롤 초기화는 위 useLayoutEffect가 처리)
        .add(() => {
          navigate(to);
        })
        // 3) 새 페이지가 마운트될 시간 + 이름 노출 후 막이 위로 걷힘
        .to(tx, { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" }, "+=0.5")
        .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<0.1")
        .set(el, { visibility: "hidden" });
    },
    [navigate, pathname],
  );

  return (
    <Ctx.Provider value={go}>
      {children}
      <div ref={cover} className={s.cover} aria-hidden="true">
        <p ref={text} className={s.label} />
      </div>
    </Ctx.Provider>
  );
}

interface TransitionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  label?: string; // 전환 막에 보여줄 이름
}

// href를 유지해서 새 탭 열기, 우클릭 복사 등 기본 동작은 그대로 둠
export function TransitionLink({ to, label, onClick, ...rest }: TransitionLinkProps) {
  const go = usePageTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    go(to, label);
  };

  return <a href={to} onClick={handleClick} {...rest} />;
}

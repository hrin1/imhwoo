import { useEffect, useRef } from "react";
import gsap from "gsap";
import s from "./Header.module.scss";

interface HeaderProps {
  isLoaded: boolean;
}

const Header = ({ isLoaded }: HeaderProps) => {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded || !headerRef.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(headerRef.current, { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        headerRef.current,
        { yPercent: -100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, delay: 0.7, ease: "power3.out" },
      );
    }, headerRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <div ref={headerRef} className={s.header}>
      <a href="/" className={s.logo}>
        nhw
      </a>
      <nav className={s.nav}>
        <a href="#works" className={s.link}>
          Works
        </a>
        <a href="#about" className={s.link}>
          About
        </a>
        <a href="#contact" className={s.link}>
          Contact
        </a>
      </nav>
    </div>
  );
};

export default Header;

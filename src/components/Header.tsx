import s from './Header.module.scss';

const Header = () => {
  return (
    <div className={s.header}>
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
  )
}

export default Header
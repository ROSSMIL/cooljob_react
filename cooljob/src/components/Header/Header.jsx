import styles from "./Header.module.css";
import Button from "../Shared/Button/Button";

const navLinks = [
  { id: 1, title: "Поиск работы", href: "#" },
  { id: 2, title: "Поиск стартапов", href: "#" },
];

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div>
          <a href="#" className={styles.logo}>
            Cooljob
          </a>

          {navLinks.map((link) => (
            <a key={link.id} href={link.href} className={styles.link}>
              {link.title}
            </a>
          ))}
        </div>

        <div>
          <a href="#" className={styles.reg}>
            Регистрация
          </a>

          <Button text="Вход" variant="secondary" />
        </div>
      </div>
    </header>
  );
}

export default Header;

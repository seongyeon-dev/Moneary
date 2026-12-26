import { UserRound } from "lucide-react";
import styles from "./Header.module.css";

interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>

      <button className={styles.profile}>
        <UserRound size={20} />
        <span>성연님</span>
      </button>
    </header>
  );
}

export default Header;
import {
  House,
  Wallet,
  ChartColumn,
  Sparkles,
  ChartPie,
  Building2,
  PiggyBank,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

const menuItems = [
  { name: "홈", icon: House, path: "/" },
  { name: "소비 관리", icon: Wallet, path: "/transactions" },
  { name: "소비 분석", icon: ChartColumn, path: "/statistics" },
  { name: "AI 분석", icon: Sparkles, path: "/ai-analysis" },
  { name: "예산 관리", icon: ChartPie, path: "/budget" },
  { name: "자취 생활비", icon: Building2, path: "/living-expenses" },
  { name: "저축 목표", icon: PiggyBank, path: "/savings" },
  { name: "설정", icon: Settings, path: "/settings" },
];

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h1>Moneary</h1>
        <p>Spend Better, Live Better</p>
      </div>

      <nav className={styles.menu}>
        {menuItems.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `${styles.menuItem} ${isActive ? styles.active : ""}`
            }
          >
            <Icon size={19} strokeWidth={1.7} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
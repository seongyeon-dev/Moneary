import type { ReactNode } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import styles from "./MainLayout.module.css";

interface MainLayoutProps {
  title: string;
  children: ReactNode;
}

function MainLayout({ title, children }: MainLayoutProps) {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.container}>
        <Header title={title} />

        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
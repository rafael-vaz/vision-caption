import type { ReactNode } from "react";
import styles from "./main.module.css";

interface IMain {
  children: ReactNode;
}

const Main = ({ children }: IMain) => {
  return <main className={styles.mainContent}>{children}</main>;
};

export default Main;

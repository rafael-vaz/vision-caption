import type { ReactNode } from "react";
import styles from "./content-box.module.css";

interface IContentBoxProps {
  children: ReactNode;
}

const ContentBox = ({ children }: IContentBoxProps) => {
  return <div className={styles.contentBox}>{children}</div>;
};

export default ContentBox;

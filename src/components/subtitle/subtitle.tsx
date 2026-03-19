import type { LucideProps } from "lucide-react";
import React from "react";
import styles from "./subtitle.module.css";

interface ISubtitle {
  icon?: React.ForwardRefExoticComponent<Omit<LucideProps, "ref">>;
  text: string;
}

const Subtitle = ({ icon: Icon, text = "" }: ISubtitle) => {
  return (
    <h3 className={styles.subtitle}>
      {Icon && <Icon size={16} />}
      <span>{text}</span>
    </h3>
  );
};

export default Subtitle;

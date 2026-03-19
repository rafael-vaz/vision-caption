import type { LucideProps } from "lucide-react";
import React, { type ReactNode } from "react";
import Subtitle from "../subtitle/subtitle";
import styles from "./section.module.css";
import FileContext from "../../contexts/file-context";
import Skeleton from "../skeleton/skeleton";

export interface ISectionProps {
  title: string;
  icon?: React.ForwardRefExoticComponent<Omit<LucideProps, "ref">>;
  content?: ReactNode;
}

const Section = ({ title, icon, content = "" }: ISectionProps) => {
  const fileContext = React.useContext(FileContext);
  const { isGenerating } = fileContext;

  return (
    <div className={styles.section}>
      <Subtitle text={title} icon={icon} />
      {isGenerating ? (
        <Skeleton className={styles.sectionContentSkeleton} />
      ) : (
        content
      )}
    </div>
  );
};

export default Section;

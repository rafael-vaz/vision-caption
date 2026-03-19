import React from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import styles from "./copy-box.module.css";
import { Check, Copy } from "lucide-react";

interface ICopyBoxProps {
  value?: string;
}

const CopyBox = ({ value = "" }: ICopyBoxProps) => {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className={styles.copyBox}>
      <CopyToClipboard
        text={value}
        onCopy={() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1000);
        }}
      >
        <button
          className={styles.copyBoxBtn}
          title="Copiar"
          aria-label="Copiar"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </CopyToClipboard>
      <div className={styles.copyBoxContent}>{value}</div>
    </div>
  );
};

export default CopyBox;

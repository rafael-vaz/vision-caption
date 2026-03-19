import { useRef } from "react";
import Button from "../button/button";
import { Upload } from "lucide-react";
import styles from "./filepicker.module.css";

interface IFilePickerProps {
  onChange?: (file: File) => void;
  disabled?: boolean;
}

export function FilePicker({ onChange, disabled = false }: IFilePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className={styles.filepicker}>
      <Button
        onClick={handleClick}
        icon={Upload}
        size="small"
        title="Selecionar imagem"
        aria-label="Selecionar imagem"
        disabled={disabled}
      />
      <input
        type="file"
        ref={inputRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onChange?.(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

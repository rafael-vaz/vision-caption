import { Image } from "lucide-react";
import styles from "./image-preview.module.css";
import FileContext from "../../contexts/file-context";
import React from "react";

const ImagePreview = () => {
  const fileContext = React.useContext(FileContext);
  const { fileURL } = fileContext;

  return (
    <div className={styles.imagePreview} data-active={!!fileURL}>
      {fileURL ? (
        <img src={fileURL} aria-label="Preview da imagem" />
      ) : (
        <Image size={56} />
      )}
    </div>
  );
};

export default ImagePreview;

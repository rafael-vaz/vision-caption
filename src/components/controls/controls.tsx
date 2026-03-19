import React from "react";
import Input from "../input/input";
import Button from "../button/button";
import { CircleCheckBig, Loader, RefreshCcw } from "lucide-react";
import styles from "./controls.module.css";
import { FilePicker } from "../filepicker/filepicker";

import FileContext from "../../contexts/file-context";
import { handleImageFiles } from "../../utils/handle-image-files";
import { generateImageDescription } from "../../gemini/ai";

const Controls = () => {
  const {
    fileURL,
    fileDescription,
    isGenerating,
    setFileName,
    setFileURL,
    setFileDescription,
    setIsGenerating,
  } = React.useContext(FileContext);
  const [fileObject, setFileObject] = React.useState<File | null>(null);
  const debounceRef = React.useRef<number | null>(null);
  const lastValueRef = React.useRef("");
  const previousUrlRef = React.useRef<string | null>(null);

  const resetState = React.useCallback(() => {
    setFileURL("");
    setFileName("");
    setFileDescription("");
  }, [setFileName, setFileURL, setFileDescription]);

  const getFileName = React.useCallback((urlString: string) => {
    if (urlString.startsWith("blob:")) return "Arquivo local";

    try {
      const url = new URL(urlString);
      return url.pathname.split("/").pop() || "Imagem externa";
    } catch {
      return "Imagem externa";
    }
  }, []);

  const handleFilePickerChange = React.useCallback(
    (file: File) => {
      const checkedFile = handleImageFiles(file);
      if (!checkedFile) return;

      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }

      const url = URL.createObjectURL(checkedFile);
      previousUrlRef.current = url;

      setFileName(checkedFile.name);
      setFileURL(url);
      setFileObject(checkedFile);
    },
    [setFileName, setFileURL],
  );

  React.useEffect(() => {
    return () => {
      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }
    };
  }, []);

  const handleInputChange = React.useCallback(
    (value: string) => {
      const trimmed = value.trim();
      lastValueRef.current = trimmed;

      if (!trimmed) {
        resetState();
        return;
      }

      const img = new Image();

      img.onload = () => {
        if (lastValueRef.current !== trimmed) return;

        setFileURL(trimmed);
        setFileName(getFileName(trimmed));
      };

      img.onerror = () => {
        if (lastValueRef.current !== trimmed) return;
        resetState();
      };

      img.src = trimmed;
    },
    [getFileName, resetState, setFileName, setFileURL],
  );

  const handleReset = React.useCallback(() => {
    resetState();
    setFileObject(null);
  }, [resetState]);

  const handleGenerateDescription = async () => {
    if (!fileURL) return;
    setIsGenerating(true);
    setFileDescription("");
    try {
      let description = "";
      if (fileURL.startsWith("blob:")) {
        if (fileObject) {
          description = await generateImageDescription({ file: fileObject });
        } else {
          setFileDescription("Arquivo não encontrado para envio.");
          setIsGenerating(false);
          return;
        }
      } else {
        description = await generateImageDescription({ url: fileURL });
      }
      setFileDescription(description);
    } catch (error) {
      console.error(error);
      setFileDescription(
        error instanceof Error ? error.message : "Erro ao gerar descrição.",
      );
    } finally {
      setIsGenerating(false);
    }
  };

  React.useEffect(() => {
    console.log(fileDescription);
  }, [fileDescription]);

  const debouncedHandleInputChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = window.setTimeout(() => {
        handleInputChange(value);
      }, 200);
    },
    [handleInputChange],
  );

  return (
    <section className={styles.controls}>
      <div>
        <span className={styles.warning}>
          Insira a URL da imagem ou faça o upload de um arquivo local.
        </span>

        <div className={styles.controlsImage}>
          <Input
            type="text"
            placeholder="URL da imagem"
            aria-label="URL da imagem"
            onChange={debouncedHandleInputChange}
            value={fileURL}
            disabled={isGenerating}
          />

          <FilePicker
            onChange={handleFilePickerChange}
            disabled={isGenerating}
          />

          <Button
            size="small"
            icon={RefreshCcw}
            title="Reiniciar"
            aria-label="Reiniciar"
            onClick={handleReset}
            disabled={isGenerating}
          />
        </div>
      </div>

      <Button
        variant="gradient"
        text={isGenerating ? "Gerando..." : "Gerar descrições"}
        icon={isGenerating ? Loader : CircleCheckBig}
        disabled={!fileURL || isGenerating}
        onClick={handleGenerateDescription}
      />
    </section>
  );
};

export default Controls;

import React, { type ReactNode } from "react";

interface IFileContext {
  fileName: string;
  fileURL: string;
  fileDescription: string;
  isGenerating: boolean;
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>;
  setFileName: React.Dispatch<React.SetStateAction<string>>;
  setFileURL: React.Dispatch<React.SetStateAction<string>>;
  setFileDescription: React.Dispatch<React.SetStateAction<string>>;
}

interface FileContextProviderProps {
  children: ReactNode;
}

const FileContext = React.createContext({} as IFileContext);

export const FileContextProvider = ({ children }: FileContextProviderProps) => {
  const [fileName, setFileName] = React.useState("");
  const [fileURL, setFileURL] = React.useState("");
  const [fileDescription, setFileDescription] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);

  return (
    <FileContext.Provider
      value={{
        fileName,
        fileURL,
        fileDescription,
        isGenerating,
        setFileName,
        setFileURL,
        setFileDescription,
        setIsGenerating,
      }}
    >
      {children}
    </FileContext.Provider>
  );
};

export default FileContext;

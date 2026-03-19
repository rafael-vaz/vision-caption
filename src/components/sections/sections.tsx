import { MessageSquareText, Mic, type LucideProps } from "lucide-react";
import React, { type ReactNode } from "react";
import WarningBox from "../warning-box/warning-box";
import Section from "./section";
import FileContext from "../../contexts/file-context";
import CopyBox from "../copy-box/copy-box";
import AudioPlayer from "../audio-player/audio-player";

export interface ISection {
  title: string;
  icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref">>;
  content: ReactNode;
}

const Sections = () => {
  const fileContext = React.useContext(FileContext);
  const { fileDescription } = fileContext;

  const sectionsMap: ISection[] = React.useMemo(
    () => [
      {
        icon: MessageSquareText,
        title: "Legenda",
        content: fileDescription ? (
          <CopyBox value={fileDescription} />
        ) : (
          <WarningBox text="A legenda da imagem é exibida aqui." />
        ),
      },
      {
        icon: Mic,
        title: "Áudio descrição",
        content: fileDescription ? (
          <AudioPlayer text={fileDescription} />
        ) : (
          <WarningBox text="O áudio de descrição da imagem é exibido aqui." />
        ),
      },
    ],
    [fileDescription],
  );

  return (
    <section>
      {sectionsMap.map(({ icon, title, content }) => {
        return (
          <Section key={title} icon={icon} title={title} content={content} />
        );
      })}
    </section>
  );
};

export default Sections;

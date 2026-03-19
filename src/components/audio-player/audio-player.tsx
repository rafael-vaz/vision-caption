import React from "react";
import Button from "../button/button";
import { Pause, Play, StepForward, StopCircle } from "lucide-react";
import styles from "./audio-player.module.css";

interface Props {
  text: string;
}

type AudioStatus = "idle" | "playing" | "paused";

const AudioPlayer: React.FC<Props> = ({ text }) => {
  const utteranceRef = React.useRef<SpeechSynthesisUtterance | null>(null);
  const [status, setStatus] = React.useState<AudioStatus>("idle");
  const pausedButtonLabel = status === "paused" ? "Resumir" : "Pausar";

  const handlePlay = () => {
    if (!text || status === "playing") return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";

    utterance.onend = () => {
      setStatus("idle");
    };

    utterance.onerror = () => {
      setStatus("idle");
    };

    utteranceRef.current = utterance;

    speechSynthesis.speak(utterance);
    setStatus("playing");
  };

  const handlePauseResume = () => {
    if (status === "playing") {
      speechSynthesis.pause();
      setStatus("paused");
    } else if (status === "paused") {
      speechSynthesis.resume();
      setStatus("playing");
    }
  };

  const handleStop = () => {
    if (status === "idle") return;

    speechSynthesis.cancel();
    setStatus("idle");
  };

  React.useEffect(() => {
    return () => {
      speechSynthesis.cancel();
    };
  }, [text]);

  return (
    <div className={styles.audioPlayer}>
      <Button
        onClick={handlePlay}
        disabled={status === "playing"}
        icon={Play}
        title="Reproduzir"
        aria-label="Reproduzir"
        size="small"
      />

      <Button
        onClick={handlePauseResume}
        disabled={status === "idle"}
        icon={status === "paused" ? StepForward : Pause}
        aria-label={pausedButtonLabel}
        title={pausedButtonLabel}
        size="small"
      />

      <Button
        icon={StopCircle}
        onClick={handleStop}
        disabled={status === "idle"}
        title="Parar"
        aria-label="Parar"
        size="small"
      />
    </div>
  );
};

export default AudioPlayer;

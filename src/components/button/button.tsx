import type { LucideProps } from "lucide-react";
import styles from "./button.module.css";

interface IButton extends React.ComponentProps<"button"> {
  text?: string;
  size?: "default" | "small";
  variant?: "gradient" | "solid";
  icon?: React.ForwardRefExoticComponent<Omit<LucideProps, "ref">>;
}

const Button = ({
  text = "",
  size = "default",
  variant = "solid",
  icon: Icon,
  ...props
}: IButton) => {
  const enableText = size !== "small";
  return (
    <button
      className={styles.button}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {enableText && <span>{text}</span>}
      {Icon && <Icon size={16} />}
    </button>
  );
};

export default Button;

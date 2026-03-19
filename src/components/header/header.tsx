import logoLarge from "../../assets/img/large-logo.svg";
import styles from "./header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <img src={logoLarge} height={63} width={180} alt="Vision Caption" />
      <p>
        Gere legendas e descrições em áudio para suas imagens de forma rápida,
        simples e eficiente.
      </p>
    </header>
  );
};

export default Header;

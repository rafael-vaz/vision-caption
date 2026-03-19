import styles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>
        Desenvolvido com <span>♡</span> por <strong>Rafael Vaz</strong>
      </p>
    </footer>
  );
};

export default Footer;

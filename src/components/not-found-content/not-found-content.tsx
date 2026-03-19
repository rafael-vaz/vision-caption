import { Unlink } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./not-found-content.module.css";

const NotFoundContent = () => {
  return (
    <div className={styles.notFoundContent}>
      <Unlink size={46} />
      <h1>Página não encontrada.</h1>
      <p>
        Opa, parece que você se perdeu por aqui… 😅 Essa página não existe ou
        não está disponível. Que tal voltar para a{" "}
        <Link to="/">página inicial</Link>?
      </p>
    </div>
  );
};

export default NotFoundContent;

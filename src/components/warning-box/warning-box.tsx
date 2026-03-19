import styles from "./warning-box.module.css";

interface IWarningBox {
  text: string;
}

const WarningBox = ({ text }: IWarningBox) => {
  return (
    <div className={styles.warningBox}>
      <p>{text}</p>
    </div>
  );
};

export default WarningBox;

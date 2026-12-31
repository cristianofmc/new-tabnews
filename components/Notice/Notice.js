import styles from "./Notice.module.css";

export default function Notice({ children }) {
  return (
    <div role="status" className={styles.notice}>
      {children}
    </div>
  );
}

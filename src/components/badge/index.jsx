import styles from "./Badge.module.css";

function Badge({ text, type = "default" }) {
  return <span className={`${styles.badge} ${styles[type]}`}>{text}</span>;
}

export default Badge;

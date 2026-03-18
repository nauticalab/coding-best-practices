import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>
          📘 Coding Best Practices — built with{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js
          </a>{" "}
          by{" "}
          <a
            href="https://github.com/nauticalab"
            target="_blank"
            rel="noopener noreferrer"
          >
            nauticalab
          </a>
        </p>
        <p className={styles.copy}>© {year} nauticalab. MIT License.</p>
      </div>
    </footer>
  );
}

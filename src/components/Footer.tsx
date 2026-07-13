import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} Abhishek Jagtap. All rights reserved.
          </div>
        </div>
        <div className={styles.right}>
          <a
            href="https://github.com/jagtap9100?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abhishek-jagtap-4b59a9197/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>
          <a
            href="mailto:abhishek.wdeveloper@gmail.com"
            className={styles.link}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

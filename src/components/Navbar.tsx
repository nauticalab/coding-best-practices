"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandIcon}>📘</span>
          <span className={styles.brandText}>Best Practices</span>
        </Link>
        <div className={styles.links}>
          <Link
            href="/"
            className={pathname === "/" ? styles.activeLink : styles.link}
          >
            Home
          </Link>
          <Link
            href="/practices"
            className={
              pathname.startsWith("/practices")
                ? styles.activeLink
                : styles.link
            }
          >
            Guidelines
          </Link>
          <Link
            href="/about"
            className={
              pathname === "/about" ? styles.activeLink : styles.link
            }
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}

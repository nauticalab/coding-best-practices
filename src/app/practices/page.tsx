import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/practices";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Guidelines",
  description:
    "Browse all coding best practice guidelines by topic.",
};

export default function PracticesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Coding Guidelines</h1>
          <p className={styles.subtitle}>
            {categories.reduce((n, c) => n + c.principles.length, 0)} principles
            across {categories.length} topics
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.list}>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/practices/${cat.slug}`}
              className={styles.item}
              style={{ "--accent": cat.color } as React.CSSProperties}
            >
              <div className={styles.itemLeft}>
                <span className={styles.itemIcon}>{cat.icon}</span>
                <div>
                  <h2 className={styles.itemTitle}>{cat.title}</h2>
                  <p className={styles.itemDescription}>{cat.description}</p>
                </div>
              </div>
              <div className={styles.itemRight}>
                <span className={styles.badge}>{cat.principles.length}</span>
                <span className={styles.arrow}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

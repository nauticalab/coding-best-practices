import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/practices";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "About the Coding Best Practices website.",
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>About This Site</h1>
          <p className={styles.subtitle}>
            A free, open-source reference for writing better software.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <section className={styles.section}>
          <h2>What is this?</h2>
          <p>
            <strong>Coding Best Practices</strong> is a curated, practical guide
            to writing clean, maintainable, and professional code. It covers
            topics ranging from naming conventions and code organization to
            design principles, testing strategies, and team workflows.
          </p>
          <p>
            Unlike academic texts, each guideline comes with concrete code
            examples showing what to do — and what to avoid.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Who is it for?</h2>
          <ul>
            <li>
              <strong>Junior developers</strong> building solid habits early
            </li>
            <li>
              <strong>Mid-level engineers</strong> looking to sharpen their
              craft
            </li>
            <li>
              <strong>Tech leads</strong> establishing team standards
            </li>
            <li>
              <strong>Anyone</strong> who cares about writing code that lasts
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Topics Covered</h2>
          <div className={styles.topicGrid}>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/practices/${cat.slug}`}
                className={styles.topicCard}
                style={{ "--accent": cat.color } as React.CSSProperties}
              >
                <span>{cat.icon}</span>
                <span>{cat.title}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>Built with</h2>
          <ul>
            <li>
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                Next.js 14
              </a>{" "}
              — React framework with App Router
            </li>
            <li>TypeScript — end-to-end type safety</li>
            <li>CSS Modules — scoped, zero-runtime styling</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Open Source</h2>
          <p>
            This project is open source and available on{" "}
            <a
              href="https://github.com/nauticalab/coding-best-practices"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            . Contributions, corrections, and suggestions are welcome.
          </p>
          <Link href="/practices" className={styles.cta}>
            Browse Guidelines →
          </Link>
        </section>
      </div>
    </div>
  );
}

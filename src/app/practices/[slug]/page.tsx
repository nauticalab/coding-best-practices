import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug, getAllSlugs } from "@/lib/practices";
import styles from "./page.module.css";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);
  if (!category) return { title: "Not Found" };
  return {
    title: category.title,
    description: category.description,
  };
}

export default function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbContent}>
          <Link href="/practices" className={styles.breadcrumbLink}>
            ← Guidelines
          </Link>
        </div>
      </div>

      {/* Header */}
      <div
        className={styles.header}
        style={{ "--accent": category.color } as React.CSSProperties}
      >
        <div className={styles.headerContent}>
          <span className={styles.headerIcon}>{category.icon}</span>
          <h1 className={styles.title}>{category.title}</h1>
          <p className={styles.subtitle}>{category.description}</p>
          <span className={styles.count}>
            {category.principles.length} principles
          </span>
        </div>
      </div>

      {/* Principles */}
      <div className={styles.container}>
        {category.principles.map((principle, index) => (
          <article key={index} className={styles.principle}>
            <div className={styles.principleHeader}>
              <span className={styles.principleNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className={styles.principleTitle}>{principle.title}</h2>
            </div>
            <p className={styles.principleDescription}>
              {principle.description}
            </p>

            {(principle.good || principle.bad) && (
              <div className={styles.codeExamples}>
                {principle.good && (
                  <div className={styles.codeBlock}>
                    <div className={styles.codeLabel}>
                      <span className={styles.codeLabelGood}>✅ Do this</span>
                    </div>
                    <pre>
                      <code>{principle.good}</code>
                    </pre>
                  </div>
                )}
                {principle.bad && (
                  <div className={styles.codeBlock}>
                    <div className={styles.codeLabel}>
                      <span className={styles.codeLabelBad}>❌ Avoid this</span>
                    </div>
                    <pre>
                      <code>{principle.bad}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}

        {/* Navigation */}
        <div className={styles.navLinks}>
          <Link href="/practices" className={styles.navBack}>
            ← All Guidelines
          </Link>
        </div>
      </div>
    </div>
  );
}

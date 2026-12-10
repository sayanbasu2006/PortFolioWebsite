import { identity } from "@/data/identity";
import { palaceChapters } from "@/data/palaceChapters";
import { pageMetadata } from "@/lib/seo";
import styles from "./directory.module.css";

export const metadata = pageMetadata(
  "/chapters", "Chapter Index — The House of Basu",
  "A directory of the eight chapters of Sayan Basu’s portfolio, from the Royal Decree to Royal Correspondence.",
);

export default function ChaptersPage() {
  return <main className={styles.page}>
    <a className={styles.back} href="/?view=palace"><span aria-hidden="true">←</span> Palace entrance</a>
    <div className={styles.directory}>
      <header className={styles.masthead}>
        <h1>{identity.house}</h1>
        <p lang="la">{identity.motto}</p>
      </header>
      <nav aria-label="Palace chapter index">
        <ol className={styles.list} role="list">
          {palaceChapters.map(({ numeral, anchor, title, description, icon }) =>
            <li key={anchor}>
              <a className={styles.chapter} href={`/#${anchor}`}>
                <span className={styles.numeral} aria-hidden="true">{numeral}</span>
                <span className={styles.copy}>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
                <svg className={styles.icon} width="26" height="26" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </a>
            </li>,
          )}
        </ol>
      </nav>
      <p className={styles.inscription} lang="la">Ad maiora.</p>
    </div>
  </main>;
}

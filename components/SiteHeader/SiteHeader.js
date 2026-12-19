import Link from "next/link";
import NavLink from "#components/NavLink/NavLink.js";
import Mascot from "#components/Mascot/Mascot.js";
import Wordmark from "#components/Wordmark/Wordmark.js";
import styles from "./SiteHeader.module.css";

export default function SiteHeader({ lang }) {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div>
          <Link href={`/${lang}`} className={styles.brand}>
            <Mascot className={styles.mascot} />
            <Wordmark className={styles.wordmark} />
          </Link>
          <p className={styles.headerDescription}>
            Technology, quality and AI · with AI insights · text no. 0 · since
            2026
          </p>
        </div>
        <nav>
          <ul role="list" className={styles.navList}>
            <li>
              <NavLink href={`/${lang}`}>Home</NavLink>
            </li>
          </ul>
        </nav>
        <form
          role="search"
          action={`/${lang}/search`}
          className={styles.search}
        >
          <input
            type="search"
            name="q"
            aria-label="Search the site"
            placeholder="Search the site"
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </header>
  );
}

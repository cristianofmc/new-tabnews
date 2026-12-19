import Link from "next/link";
import config from "#infra/config.js";
import Mascot from "#components/Mascot/Mascot.js";
import Wordmark from "#components/Wordmark/Wordmark.js";
import styles from "./SiteFooter.module.css";

const FOOTER_LINKS = [
  ["Tags", [["All tags", "tags"]]],
  [
    "Archive",
    [
      ["By week", "archive/week"],
      ["By month", "archive/month"],
      ["Author's picks", "picks"],
      ["Random post", "random"],
    ],
  ],
  [
    "About",
    [
      ["Who writes", "about"],
      ["AI here", "ai"],
      ["Contact", "contact"],
    ],
  ],
  [
    "Subscribe",
    [
      ["Weekly letter", "newsletter"],
      ["RSS", "rss.xml"],
    ],
  ],
  [
    "Rules",
    [
      ["Privacy policy", "privacy"],
      ["Terms of use", "terms"],
      ["AI policy", "ai-policy"],
    ],
  ],
];

export default function SiteFooter({ lang }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Link href={`/${lang}`} className={styles.brandLink}>
            <Mascot className={styles.mascot} />
            <Wordmark className={styles.wordmark} />
          </Link>
          <p className={styles.blurb}>
            Personal blog about Rust, networks and infrastructure. A new post at
            11am, three to five times a week.
          </p>
        </div>
        {FOOTER_LINKS.map(([menu, menuItem]) => (
          <div key={menu}>
            <h2 className={styles.columnTitle}>{menu}</h2>
            <ul role="list" className={styles.links}>
              {menuItem.map(([linkName, href]) => (
                <li key={linkName}>
                  <Link href={`/${lang}/${href}`}>{linkName}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className={styles.credit}>
        © 2026 {config.appName} · maintained by Cristiano Castro
      </p>
    </footer>
  );
}

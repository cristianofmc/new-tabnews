import styles from "./SiteTopBar.module.css";

export default function SiteTopBar({ lang, season }) {
  const DATE_OPTIONS = {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Fortaleza",
  };

  const formattedDate = new Intl.DateTimeFormat(lang, DATE_OPTIONS).format(
    new Date(),
  );

  return (
    <div className={styles.topBar}>
      <div className={styles.topBarContent}>
        <span className={styles.topBarBolderText}>
          3 to 5 posts a week, at 11am
        </span>
        <span>
          {formattedDate} · Theme:{" "}
          <span className={styles.seasonTopBar}>{season}</span>
        </span>
      </div>
    </div>
  );
}

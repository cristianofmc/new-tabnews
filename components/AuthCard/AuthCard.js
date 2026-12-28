import styles from "./AuthCard.module.css";

const STEPS = [
  ["signUp", "Sign up"],
  ["activation", "Activation"],
  ["done", "Done"],
];

export default function AuthCard({
  band,
  currentStep,
  title,
  lead,
  altAction,
  live = false,
  children,
}) {
  const body = (
    <>
      <h1 className={styles.title}>{title}</h1>
      {lead && <p className={styles.lead}>{lead}</p>}
      {children}
    </>
  );

  return (
    <section className={styles.card}>
      <div className={styles.band} aria-hidden="true">
        <span className={styles.bandText}>{band}</span>
      </div>
      <div className={styles.content}>
        {currentStep && (
          <ol className={styles.steps} role="list">
            {STEPS.map(([key, label]) => (
              <li
                key={key}
                aria-current={key === currentStep ? "step" : undefined}
              >
                {label}
              </li>
            ))}
          </ol>
        )}

        {live ? <div role="status">{body}</div> : body}

        {altAction && <p className={styles.altAction}>{altAction}</p>}
      </div>
    </section>
  );
}

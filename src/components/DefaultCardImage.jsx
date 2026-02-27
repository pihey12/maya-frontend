import styles from '../styles/DefaultCardImage.module.css';

/**
 * Default credit/debit card illustration (no external image).
 * Matches the “card” visual from the design.
 */
export default function DefaultCardImage() {
  return (
    <div className={styles.card} aria-hidden>
      <div className={styles.cardShine} />
      <div className={styles.cardChip} />
      <div className={styles.cardLines} />
      <div className={styles.cardLogo}>CARD</div>
    </div>
  );
}

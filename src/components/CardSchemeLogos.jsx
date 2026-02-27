import { SCHEMES } from '../utils/cardValidation';
import { CardSchemeIcon } from './CardSchemeIcons';
import styles from '../styles/CardSchemeLogos.module.css';

const LABELS = {
  [SCHEMES.VISA]: 'Visa',
  [SCHEMES.MASTERCARD]: 'Mastercard',
  [SCHEMES.AMEX]: 'Amex',
  [SCHEMES.JCB]: 'JCB',
};

export default function CardSchemeLogos({ detectedScheme }) {
  const schemes = [SCHEMES.VISA, SCHEMES.MASTERCARD, SCHEMES.AMEX, SCHEMES.JCB];
  return (
    <div className={styles.wrapper} aria-label="Card networks">
      {schemes.map((scheme) => (
        <span
          key={scheme}
          className={`${styles.logo} ${detectedScheme === scheme ? styles.detected : ''}`}
          title={LABELS[scheme]}
          aria-current={detectedScheme === scheme ? 'true' : undefined}
        >
          <CardSchemeIcon scheme={scheme} size="medium" />
        </span>
      ))}
    </div>
  );
}

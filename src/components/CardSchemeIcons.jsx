import { SCHEMES } from '../utils/cardValidation';
import styles from '../styles/CardSchemeIcons.module.css';

/**
 * Default SVG icons for card schemes (Visa, Mastercard, Amex, JCB).
 * Minimal, recognizable shapes; no external assets.
 */
function IconVisa({ className, ariaHidden }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
    >
      <text x="2" y="11" fill="#1A1F71" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700">
        VISA
      </text>
    </svg>
  );
}

function IconMastercard({ className, ariaHidden }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
    >
      <circle cx="12" cy="10" r="8" fill="#EB001B" />
      <circle cx="20" cy="10" r="8" fill="#F79E1B" />
      <path
        d="M16 5.05a8 8 0 0 1 0 9.9 8 8 0 0 0 0-9.9z"
        fill="#FF5F00"
        fillOpacity="0.8"
      />
    </svg>
  );
}

function IconAmex({ className, ariaHidden }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
    >
      <rect width="44" height="14" rx="2" fill="#006FCF" />
      <text x="22" y="10" fill="#fff" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">
        AMEX
      </text>
    </svg>
  );
}

function IconJCB({ className, ariaHidden }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden}
    >
      <rect width="36" height="14" rx="2" fill="#0E4C96" />
      <text x="18" y="10" fill="#fff" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="700" textAnchor="middle">
        JCB
      </text>
    </svg>
  );
}

const ICONS = {
  [SCHEMES.VISA]: IconVisa,
  [SCHEMES.MASTERCARD]: IconMastercard,
  [SCHEMES.AMEX]: IconAmex,
  [SCHEMES.JCB]: IconJCB,
};

export function CardSchemeIcon({ scheme, className, size = 'medium', ariaHidden = true }) {
  const Icon = scheme ? ICONS[scheme] : null;
  if (!Icon) return null;
  return (
    <span
      className={`${styles.icon} ${styles[size]} ${className || ''}`}
      aria-hidden={ariaHidden}
    >
      <Icon className={styles.svg} aria-hidden={ariaHidden} />
    </span>
  );
}

export default CardSchemeIcon;

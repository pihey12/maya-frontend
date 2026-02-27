import { useState, useCallback } from 'react';
import {
  validateCardNumber,
  validateExpiry,
  validateCvv,
  detectScheme,
  SCHEMES,
} from '../utils/cardValidation';
import CardSchemeLogos from './CardSchemeLogos';
import DefaultCardImage from './DefaultCardImage';
import { CardSchemeIcon } from './CardSchemeIcons';
import styles from '../styles/CardForm.module.css';

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '');
  const scheme = detectScheme(digits);
  if (scheme === SCHEMES.AMEX) {
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
  }
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

function formatExpiry(value) {
  const v = value.replace(/\D/g, '');
  if (v.length >= 2) {
    return v.slice(0, 2) + '/' + v.slice(2, 4);
  }
  return v;
}

const initialState = {
  firstName: '',
  lastName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

export default function CardForm() {
  const [form, setForm] = useState(initialState);
  const [touched, setTouched] = useState({});
  const [submitMessage, setSubmitMessage] = useState(null);

  const cardResult = validateCardNumber(form.cardNumber);
  const expiryResult = validateExpiry(form.expiry);
  const cvvResult = validateCvv(form.cvv, cardResult.scheme);

  const allValid =
    cardResult.valid && expiryResult.valid && cvvResult.valid;
  const anyTouched = touched.cardNumber || touched.expiry || touched.cvv;

  const update = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSubmitMessage(null);
  }, []);

  const handleCardNumberChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '');
    const scheme = detectScheme(raw);
    const maxLen = scheme === SCHEMES.AMEX ? 15 : 16;
    const limited = raw.slice(0, maxLen);
    update('cardNumber', formatCardNumber(limited));
  };

  const handleExpiryChange = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 4);
    update('expiry', formatExpiry(v));
  };

  const handleCvvChange = (e) => {
    const scheme = detectScheme(form.cardNumber.replace(/\D/g, ''));
    const max = scheme === SCHEMES.AMEX ? 4 : 3;
    const v = e.target.value.replace(/\D/g, '').slice(0, max);
    update('cvv', v);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!allValid) return;
    setSubmitMessage('Payment submitted (mock)');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <DefaultCardImage />
          <h2 className={styles.title}>Debit/Credit Card</h2>
        </div>
        <CardSchemeLogos detectedScheme={cardResult.scheme} />
      </div>

      <div className={styles.row}>
        <label className={styles.label}>
          <input
            type="text"
            placeholder="First Name"
            className={styles.input}
            value={form.firstName}
            onChange={(e) => update('firstName', e.target.value)}
            autoComplete="given-name"
          />
        </label>
        <label className={styles.label}>
          <input
            type="text"
            placeholder="Last Name"
            className={styles.input}
            value={form.lastName}
            onChange={(e) => update('lastName', e.target.value)}
            autoComplete="family-name"
          />
        </label>
      </div>

      <div className={styles.field}>
        <div className={styles.cardNumberWrap}>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="Card Number"
            className={`${styles.input} ${styles.cardNumberInput} ${
              anyTouched && !cardResult.valid ? styles.invalid : ''
            }`}
            value={form.cardNumber}
            onChange={handleCardNumberChange}
            onBlur={() => setTouched((t) => ({ ...t, cardNumber: true }))}
            aria-label="Card Number"
          />
          <span className={styles.schemeBadgeInside} aria-live="polite" title={cardResult.scheme?.toUpperCase()}>
            {cardResult.scheme ? (
              <CardSchemeIcon scheme={cardResult.scheme} size="small" />
            ) : null}
          </span>
        </div>
        {touched.cardNumber && !cardResult.valid && cardResult.message && (
          <span className={styles.error}>{cardResult.message}</span>
        )}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <input
            type="text"
            placeholder="Expiry Date"
            autoComplete="cc-exp"
            className={`${styles.input} ${
              touched.expiry && !expiryResult.valid ? styles.invalid : ''
            }`}
            value={form.expiry}
            onChange={handleExpiryChange}
            onBlur={() => setTouched((t) => ({ ...t, expiry: true }))}
            aria-label="Expiry Date"
          />
          {touched.expiry && !expiryResult.valid && expiryResult.message && (
            <span className={styles.error}>{expiryResult.message}</span>
          )}
        </div>
        <div className={styles.field}>
          <div className={styles.cvvWrap}>
            <input
              type="text"
              inputMode="numeric"
              placeholder="CVV"
              autoComplete="cc-csc"
              className={`${styles.input} ${styles.cvvInput} ${
                touched.cvv && !cvvResult.valid ? styles.invalid : ''
              }`}
              value={form.cvv}
              onChange={handleCvvChange}
              onBlur={() => setTouched((t) => ({ ...t, cvv: true }))}
              aria-label="CVV"
            />
            <span className={styles.cvvInfoInside} title="3 digits on back (4 for Amex)">
              i
            </span>
          </div>
          {touched.cvv && !cvvResult.valid && cvvResult.message && (
            <span className={styles.error}>{cvvResult.message}</span>
          )}
        </div>
      </div>

      {submitMessage && (
        <p className={styles.successMessage} role="status">
          {submitMessage}
        </p>
      )}

      <div className={styles.submitWrap}>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={!allValid}
        >
          Confirm and pay
        </button>
      </div>
    </form>
  );
}

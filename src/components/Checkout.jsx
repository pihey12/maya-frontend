import CardForm from './CardForm';
import OrderSummary from './OrderSummary';
import QRAndEWallets from './QRAndEWallets';
import styles from '../styles/Checkout.module.css';

export default function Checkout() {
  return (
    <div className={styles.page}>
      <div className={styles.contentWrap}>
        <div className={styles.contentInner}>
          <header className={styles.topBar} aria-label="Navigation">
            <a href="#merchant" className={styles.backLink}>
              ← Back to Merchant
            </a>
          </header>
          <div className={styles.container}>
          <div className={styles.leftColumn}>
          <section className={styles.walletCard}>
            <QRAndEWallets />
          </section>
          <p className={styles.divider}>Or pay using your debit/credit card or wallet</p>
          <section className={styles.cardCard}>
            <CardForm />
            <footer className={styles.securityBanner}>
              <span className={styles.securityIcon} aria-hidden>🔒</span>
              <span>Maya Checkout is PCI-DSS Certified</span>
              <span className={styles.securitySub}>Your payment is secured.</span>
            </footer>
          </section>
          </div>
          <div className={styles.orderSummaryWrap}>
            <OrderSummary />
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

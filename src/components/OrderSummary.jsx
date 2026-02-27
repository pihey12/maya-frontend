import styles from '../styles/OrderSummary.module.css';

const MERCHANT_NAME = 'Maya Merchant SRA V2';
const ITEM_NAME = 'PayMaya Card';
const QUANTITY = 1;
const AMOUNT = 'PHP 250.00';

export default function OrderSummary() {
  return (
    <aside className={styles.wrapper}>
      <div className={styles.brand}>
        <span className={styles.brandLogo}>maya</span>
        <span className={styles.brandTitle}>{MERCHANT_NAME}</span>
      </div>
      <h2 className={styles.heading}>Order Summary</h2>
      <div className={styles.item}>
        <div>
          <span className={styles.itemName}>{ITEM_NAME}</span>
          <span className={styles.quantity}>Quantity: {QUANTITY}</span>
        </div>
        <span className={styles.amount}>{AMOUNT}</span>
      </div>
      <hr className={styles.divider} />
      <div className={styles.totalRow}>
        <span className={styles.totalLabel}>Total Amount</span>
        <span className={styles.totalAmount}>{AMOUNT}</span>
      </div>
      <div className={styles.poweredBy}>
        Powered by <span className={styles.poweredLogo}>maya BUSINESS</span>
      </div>
    </aside>
  );
}

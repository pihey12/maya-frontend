import styles from '../styles/QRAndEWallets.module.css';

/**
 * E-wallet options with logos loaded from brand URLs.
 * Fallback to label if image fails to load (CORS or 404).
 */
const WALLETS = [
  {
    id: 'maya',
    label: 'Maya wallet',
    sublabel: 'credit',
    logoUrl: 'https://www.maya.ph/hubfs/Maya/MAYA-Mint%20Green.svg',
    alt: 'Maya',
  },
  {
    id: 'gcash',
    label: 'QR Ph',
    sublabel: 'GCash - other banks',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/52/GCash_logo.svg',
    alt: 'GCash',
  },
  {
    id: 'wechatpay',
    label: 'WeChat Pay',
    sublabel: null,
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/WeChat_Pay.png',
    alt: 'WeChat Pay',
  },
  {
    id: 'shopeepay',
    label: 'Shopee Pay',
    sublabel: null,
    logoUrl: 'https://brandlogos.net/wp-content/uploads/2022/08/shopeepay-logo_brandlogos.net_yl7nf-512x512.png',
    alt: 'Shopee Pay',
  },
];

function WalletButton({ wallet }) {
  return (
    <button
      type="button"
      className={styles.walletButton}
      onClick={() => {}}
      aria-label={`Pay with ${wallet.label}`}
    >
      <span className={styles.walletLogo}>
        <img
          src={wallet.logoUrl}
          alt=""
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
            const fallback = e.target.nextElementSibling;
            if (fallback) fallback.removeAttribute('hidden');
          }}
        />
        <span className={styles.walletLogoFallback} hidden>
          {wallet.label.charAt(0)}
        </span>
      </span>
      <span className={styles.walletLabel}>
        {wallet.label}
        {wallet.sublabel && <span className={styles.walletSublabel}> {wallet.sublabel}</span>}
      </span>
    </button>
  );
}

export default function QRAndEWallets() {
  return (
    <section className={styles.section} aria-label="QR and e-Wallets">
      <h2 className={styles.title}>QR and e-Wallets</h2>
      <div className={styles.grid}>
        {WALLETS.map((wallet) => (
          <WalletButton key={wallet.id} wallet={wallet} />
        ))}
      </div>
    </section>
  );
}

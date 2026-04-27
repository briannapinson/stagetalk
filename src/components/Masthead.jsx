import styles from './Masthead.module.css';

export default function Masthead({ onNewPost, onHome }) {
  return (
    <>
      <header className={styles.masthead}>
        <div className={styles.title}>
          STAGE<span>TALK</span>
        </div>
        <div className={styles.sub}>
          Community Stage ◆ Concert Discourse ◆ Live Music Forum
        </div>
        <nav className={styles.nav}>
          <button className={styles.navBtn} onClick={onHome}>
            Home
          </button>
          <button className={styles.navBtn} onClick={onNewPost}>
            + New Post
          </button>
        </nav>
      </header>

      <div className={styles.ticker} aria-hidden="true">
        <span className={styles.tickerInner}>
          ♪ SHARE YOUR SETLISTS ◆ RATE THE SHOW ◆ WHO'S YOUR FAVORITE OPENER?
          ◆ MOSH PIT ETIQUETTE DEBATE ◆ BEST VENUES RANKED ◆ TICKET PRICES TOO
          HIGH? ◆ SURPRISE ENCORE MOMENTS ◆ ♪ SHARE YOUR SETLISTS ◆ RATE THE
          SHOW ◆ WHO'S YOUR FAVORITE OPENER? ◆ MOSH PIT ETIQUETTE DEBATE ◆ BEST
          VENUES RANKED ◆ TICKET PRICES TOO HIGH? ◆ SURPRISE ENCORE MOMENTS ◆
        </span>
      </div>
    </>
  );
}

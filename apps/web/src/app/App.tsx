import styles from './App.module.css';

export default function App() {
  return (
    <main className={styles.foundationScreen}>
      <div className={styles.wordmark} aria-label="MOTION">MOTION<span>®</span></div>
      <div className={styles.phaseLabel}>DIGITAL COMMERCE / FOUNDATION 01</div>
      <section className={styles.intro}>
        <p className={styles.eyebrow}>SMARTPHONE COMMERCE, REIMAGINED</p>
        <h1>Technology.<br /><span>In motion.</span></h1>
        <p className={styles.description}>
          A new standard for discovering, experiencing and choosing the technology you carry.
        </p>
        <div className={styles.statusLine}>
          <span className={styles.statusDot} />
          FOUNDATION SYSTEM INITIALIZED
        </div>
      </section>
      <footer className={styles.footer}>
        <span>DESIGNED TO MOVE YOU FORWARD</span>
        <span>© MOTION 2026</span>
      </footer>
    </main>
  );
}

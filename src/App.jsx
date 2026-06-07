import ThemeToggle from './components/ThemeToggle.jsx'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.app}>
      {/* Issue #1: toggle placed top-right of header near profile. */}
      <header className={styles.header}>
        <h1 className={styles.brand}>Dashboard</h1>
        <div className={styles.actions}>
          <ThemeToggle />
          <span className={styles.profile} aria-hidden="true">\u{1F464}</span>
        </div>
      </header>
      <main className={styles.main}>
        <h2>Dark Mode Toggle Demo</h2>
        <p>Flip the switch top-right. Preference persists across reloads.</p>
      </main>
    </div>
  )
}

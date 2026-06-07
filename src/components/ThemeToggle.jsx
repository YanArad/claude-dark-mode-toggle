import { useTheme } from '../ThemeContext.jsx'
import styles from './ThemeToggle.module.css'

// Issue #1: toggle switch + sun/moon icon + tooltip.
// Issue #5: keyboard navigable, aria-label.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      title="Toggle Dark Mode"
      className={styles.toggle}
      onClick={toggleTheme}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb}>{isDark ? '\u{1F319}' : '☀️'}</span>
      </span>
    </button>
  )
}

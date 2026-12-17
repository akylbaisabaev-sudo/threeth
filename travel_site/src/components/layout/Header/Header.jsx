import styles from './Header.module.css'

const Header = ({ logo, firstLink, secondLink }) => {
  const logLink = (name) => {
    console.log(`Раздел: ${name}`)
  }

  return (
    <header className={styles.header}>
      <h2 className={styles.logo}>{logo}</h2>
      <nav className={styles.nav}>
        <a href="#info" onClick={() => logLink(firstLink)}>{firstLink}</a>
        <a href="#footer" onClick={() => logLink(secondLink)}>{secondLink}</a>
      </nav>
    </header>
  )
}

export default Header

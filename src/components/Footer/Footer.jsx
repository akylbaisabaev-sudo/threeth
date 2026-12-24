import styles from './style.module.css'

const Footer = ({ text, city, phone }) => {
  return (
    <footer className={styles.footer} id="footer">
      <p>{text}</p>
      <p>{city}</p>
      <p>{phone}</p>
    </footer>
  )
}

export default Footer

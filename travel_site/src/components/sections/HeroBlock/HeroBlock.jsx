import Button from '../../ui/Button/Button'
import styles from './HeroBlock.module.css'

const HeroBlock = ({ title, text, buttonText }) => {
  const showStart = () => {
    console.log('Выбор тура начат')
  }

  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>{text}</p>
      <Button text={buttonText} onClick={showStart} variant="light" />
    </section>
  )
}

export default HeroBlock

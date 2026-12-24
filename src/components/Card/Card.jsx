import Button from '../Button/Button'
import styles from './style.module.css'

const Card = ({ image, name, description, price }) => {
  const showTour = () => {
    console.log(`${name}: от $${price}`)
  }

  return (
    <div className={styles.card}>
      <img className={styles.image} src={image} alt={name} />
      <div className={styles.body}>
        <h3>{name}</h3>
        <p>{description}</p>
        <p className={styles.price}>от ${price}</p>
        <Button text="Подробнее" onClick={showTour} variant="dark" />
      </div>
    </div>
  )
}

export default Card

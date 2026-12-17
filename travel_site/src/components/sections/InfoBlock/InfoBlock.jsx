import Card from '../../ui/Card/Card'
import mountains from '../../../assets/images/mountains.svg'
import sea from '../../../assets/images/sea.svg'
import city from '../../../assets/images/city.svg'
import styles from './InfoBlock.module.css'

const tours = [
  { id: 1, name: 'Горы Алтая', description: 'Пешие маршруты и ночёвки в палатках', price: 450, image: mountains },
  { id: 2, name: 'Море в Турции', description: 'Неделя отдыха на берегу', price: 700, image: sea },
  { id: 3, name: 'Ночной Дубай', description: 'Небоскрёбы и экскурсии по городу', price: 950, image: city }
]

const InfoBlock = ({ title, subtitle }) => {
  return (
    <section className={styles.info} id="info">
      <h2>{title}</h2>
      <p className={styles.subtitle}>{subtitle}</p>
      <div className={styles.list}>
        {tours.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            name={item.name}
            description={item.description}
            price={item.price}
          />
        ))}
      </div>
    </section>
  )
}

export default InfoBlock

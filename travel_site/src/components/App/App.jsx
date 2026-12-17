import Header from '../layout/Header/Header'
import Footer from '../layout/Footer/Footer'
import HeroBlock from '../sections/HeroBlock/HeroBlock'
import InfoBlock from '../sections/InfoBlock/InfoBlock'
import styles from './App.module.css'

const App = () => {
  return (
    <div className={styles.app}>
      <Header logo="Горизонт" firstLink="Направления" secondLink="Контакты" />
      <HeroBlock
        title="Путешествуйте с нами"
        text="Горы, море и большие города ждут вас"
        buttonText="Выбрать тур"
      />
      <InfoBlock title="Популярные направления" subtitle="Три тура, которые выбирают чаще всего" />
      <Footer text="Горизонт, 2026" city="Бишкек" phone="+996 000 000 000" />
    </div>
  )
}

export default App

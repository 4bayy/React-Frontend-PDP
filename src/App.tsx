import './App.css'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import styles from './styles/App.module.scss'
import ProductListingPage from './pages/ProductDetailPage'

function App() {

  return (
     <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <ProductListingPage />
      </main>

      <Footer />
    </div>
  )
}

export default App

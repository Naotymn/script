import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './Pages/HomePage'
import { ArticlesPage } from './Pages/ArticlesPage'
import { ArticleDetailPage } from './Pages/ArticleDetailPage'
import { NewArticlePage } from './Pages/NewArticlePage'
import { ArticlesProvider } from './context/ArticlesContext'

function App() {
  return (
    <ArticlesProvider>
    <BrowserRouter>
      <Header />
      

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
          <Route path="/new" element={<NewArticlePage />} />
          

        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
    </ArticlesProvider>
  )
}

export default App

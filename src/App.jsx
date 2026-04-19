import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home/Home'
import Portfolio from './pages/Portfolio/Portfolio'
import PortfolioDetail from './pages/PortfolioDetail/PortfolioDetail'
import StudioPage from './pages/Studio/StudioPage'

function Layout() {
  const location = useLocation()
  const isStudio = location.pathname.startsWith('/studio')

  if (isStudio) {
    return <StudioPage />
  }

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/portfolio"          element={<Portfolio />} />
          <Route path="/portfolio/:slug"    element={<PortfolioDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/studio/*" element={<StudioPage />} />
        <Route path="/*" element={
          <>
            <Navbar />
            <main>
              <Routes>
                <Route path="/"                element={<Home />} />
                <Route path="/portfolio"       element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
              </Routes>
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </BrowserRouter>
  )
}

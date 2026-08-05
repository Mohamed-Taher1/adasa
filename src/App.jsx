import { useEffect } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router"
import Navbar from "./components/Navbar/Navbar"
import Home from "./assets/pages/Home/Home"
import Blog from "./assets/pages/Blog/Blog"
import BlogDetails from "./assets/pages/BlogDetails/BlogDetails"
import About from "./assets/pages/About/About"
import NotFound from "./assets/pages/NotFound/NotFound"
import Footer from "./components/Footer/Footer"

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return null
}

function App() {

  return (
    <BrowserRouter>
     <ScrollToTop/>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/blog" element={<Blog/>} />
      <Route path="/blog/:slug" element={<BlogDetails/>} />
      <Route path="/about" element={<About/>} />
      <Route path="*" element={<NotFound/>} />
     </Routes>
     <Footer/>
    </BrowserRouter>
  )
}

export default App

import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./Components/Header"
import Home from "./pages/Home"
import CoursesPage from "./pages/CoursesPage"
import AboutPage from "./pages/AboutPage"
import Footer from "./Components/Footer"
import TeachersPage from "./pages/TeachersPage"
import NoticesPage from "./pages/NoticesPage"
import ContactPage from "./pages/ContactPage"


const App = () => {
  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/courses" element={<CoursesPage/>} />
      <Route path="/about" element={<AboutPage/>} />
      <Route path="/teachers" element={<TeachersPage/>} />
      <Route path="/notices" element={<NoticesPage/>} />
      <Route path="/contact" element={<ContactPage/>} />
    </Routes>

    <Footer/>
    </BrowserRouter>
  )
}

export default App
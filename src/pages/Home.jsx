import About from "../Components/About"
import Contact from "../Components/Contact"
import Courses from "../Components/Courses"
// import Footer from "../Components/Footer"
import Hero from "../Components/Hero"
import Notices from "../Components/Notices"
import Teachers from "../Components/Teachers"


const Home = () => {
  return (
    <div>
      <Hero/>

    <About/>
      
      <Courses/>

      <Teachers/>

      <Notices/>

      <Contact/>

      {/* <Footer/> */}
    </div>
  )
}

export default Home
import './App.css'
import Hero from'./components/Hero'
import Navbar from './components/Navbar'
import Gallery from './components/Gallery'
import About from './components/About'
import About from './components/Footer'
import About from './components/Contact'

function App() {
  

  return (
    <div>
      <Navbar />
      <div style={{paddingTop: "70px  "}}>
        <Hero />
        <Gallery />
        <About />
        <Contact />
        <Footer />
        
      </div>
    </div>
  )
}

export default App

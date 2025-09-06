import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import MobileMenu from './Components/MobileMenu';
import LoadScreen from './Components/LoadScreen';
import Home from './Pages/Home';
import AnimationWaves from './Components/AnimationWaves';
import About from './Pages/About';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import Footer from './Pages/Footer';


const App = () => {

  const [isLoading, setIsLoading] = useState(false)

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {!isLoading && (
        <LoadScreen onComplete = {() => setIsLoading(true)}/>
      )}
      <Navbar isMenuOpen = {isMenuOpen} setIsMenuOpen = {setIsMenuOpen}/>
      <MobileMenu isMenuOpen = {isMenuOpen} setIsMenuOpen = {setIsMenuOpen} />
        <Home />
      <AnimationWaves />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App

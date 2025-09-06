import React from 'react'
import logo from '../assets/logo.jpg'
import { Download } from 'lucide-react'
import resume from '../assets/resume.pdf'

const Home = () => {
  return (
    <section id='home' className='min-h-screen flex flex-col justify-center items-center lg:flex-row-reverse gap-9 lg:gap-15'>
      <div className='text-center z-10 px-4 '>
        <img className='w-[200px] h-[150px] border-0 mt-20 rounded-full shadow-lg shadow-gray-500/70 lg:m-0 lg:max-w-[250px] object-cover object-top hover:translate-y-1 transition-all ' src={logo} alt="logo" />
      </div>
      <div className='text-center font-mono z-10 px-4'>
        <h1 className='text-4xl md:text-5xl lg:text-6xl max-w-[500px] font-semibold mb-6 px-1 bg-gradient-to-r from-green-400 via-green-800 to-amber-600 bg-clip-text text-transparent leading-right'>I am Enzo</h1>
        <p className='text-gray-400 text-lg mb-8 max-w-lg mx-auto font-bold'>Hello, I'm Enzo; an Experienced and Professional Web Developer who loves creating interactive, responsive and scalable web applications. My goal and aim is to build solutions that offers dynamic UI, high performance and incredible and delightful UX. </p>
        <div className='flex justify-center items-center space-x-4'>
            <a className='bg-gradient-to-r flex flex-row from-green-800 to-amber-800 py-3 px-6 rounded hover:-translate-y-1 hover:shadow-[0_0_15px #f0f0f0] font-semibold transition relative overflow-hidden' href="#contact">Contact Me</a>
            <a className='bg-gradient-to-r flex flex-row gap-2 from-green-800 to-amber-800 py-3 px-6 rounded hover:-translate-y-1 hover:shadow-[0_0_15px #f0f0f0] font-semibold transition relative overflow-hidden' href={resume} download>Resume <span>
                <Download size={20} className='pt-1'/>
            </span></a>
        </div>
      </div>
    </section>
  )
}

export default Home

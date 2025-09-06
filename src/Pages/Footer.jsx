import React from 'react'
import { Linkedin } from 'lucide-react'
import { Twitter } from 'lucide-react'
import { Github } from 'lucide-react'

const Footer = () => {
  return (
    <div className='min-h-[100px] flex flex-col justify-center gap-6 text-center text-lg text-gray-300 font-mono mb-10'>
      <div className='flex gap-10 p-4 justify-center text-white'>
        <a className='border p-2 text-2xl rounded hover:-translate-y-1 bg-black text-white' href="https://x.com/ReelMeiin" target='_blank'>
        <Twitter />
        </a>
        <a className='border p-2 text-2xl rounded hover:-translate-y-1 bg-gray-700 text-white' href="https://github.com/ReelMei" target='_blank'>
        <Github />
        </a>
        <a className='border p-2 text-2xl rounded hover:-translate-y-1 bg-blue-700 text-white' href="https://www.linkedin.com/in/ibrahim-fakoya-364566348" target='_blank'>
        <Linkedin />
        </a>
      </div>
      <p>&copy; Enzo. All Right Reserved 2025 </p>
    </div>
  )
}

export default Footer

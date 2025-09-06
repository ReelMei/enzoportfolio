import React from 'react'

const Contact = () => {
  return (
    <section id='contact' className='min-h-screen font-mono flex items-center justify-center py-20'>
      <div className='px-4 w-150'>
        <h2 className='max-w-3xl text-4xl font-extrabold mb-10 bg-gradient-to-r from-green-800 to-amber-600 bg-clip-text text-transparent text-center cursor-pointer'>Get In Touch</h2>

        <form action="https://formsubmit.co/reelmein6@gmail.com" method="POST" className='space-y-6'>
            <div className='relative'>
            <input type="text" id='name' name='name' placeholder='Enter your name' required className='w-full bg-gray-600 broder broder-white/10 rounded px-4 py-3 text-black transition focus:outline-none focus:border-green-800 focus:bg-gray-100'/>
        </div>
        <div className='relative'>
            <input type="email" id='email' name='email' placeholder='Example@gmail.com' required className='w-full bg-gray-600 broder broder-white/10 rounded px-4 py-3 text-black transition focus:outline-none focus:border-green-800 focus:bg-gray-100'/>
        </div>
        <div className='relative'>
            <textarea name="message" id="message" rows="6" required placeholder='Enter your message' className='w-full bg-gray-600 broder broder-white/10 rounded px-4 py-3 text-black transition focus:outline-none focus:border-green-800 focus:bg-gray-100'></textarea>
        </div>
        <button className='w-full bg-gradient-to-r from-green-800 to-amber-600 justify-center p-2 rounded-xl flex cursor-pointer relative overflow-hidden hover:-translate-y-1 '>
            Submit
        </button>
        </form>
        

      </div>
    </section>
  )
}

export default Contact

import React, { useState } from 'react'
import crypto from '../assets/enzocrypto.png'
import kolekto from '../assets/kolekto.ng.png'
import stay from '../assets/enzostay.png'
import estate from '../assets/enzoestate.png'


const Projects = () => {

    const [projects] = useState([
        {image: kolekto, 
        name:'Kolekto app', 
        brief:'Kolekto makes it easy to create, manage, and track group contributions from class dues and church donations to event payments and team collection.'
    },
    {image: stay, 
     name:'EnzoStay', 
    brief:'Enzostay is an hotel booking app that allows you reserve, pick a room for any desired occasion and purpose',
    },
    {image: crypto, 
        name:'EnzoCrypto', 
        brief:' EnzoCrypto is react powered crypto currency app that shows the trends and the chart of top coins.'
    },
    {image: estate, 
        name:'Enzoestate', 
        brief:' Enzoestate is a Proptech app that venture into real estate...'
    },
    ])

  return (
    <section id='projects' className='min-h-screen flex items-center font-mono justify-center py-20'>
      <div className='max-w-3xl mx-auto px-4'>
        <h2 className='max-w-3xl text-4xl font-extrabold mb-10 bg-gradient-to-r from-green-800 to-amber-600 bg-clip-text text-transparent text-center cursor-pointer'>Feature Projects</h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {projects.map((project, index) => (
                <div
                key={index}
                className='p-6 rounded-xl flex flex-col items-center text-center border-2  border-white/10 hover:border-blue-500 hover:shadow-white hover:-translate-y-1 transition-all hover:bg-blue-500/10'
                >
                    <h3 className='font-bold text-xl mb-4 '>{project.name}</h3>
                    <p className='text-gray-200 mb-4 '>{project.brief}</p>
                    <div className='flex flex-wrap sm:items-center gap-2 mb-4'>
                        {['React', 'Netlify.app','supabase', 'next.js'] .map((tech, index) => (
                            <span
                            key={index}
                            className='bg-blue-700/10 text-green-400 py-1 px-3 rounded-full font-semibold text-balance hover:bg-amber-900 hover:shadow-[9px_2px_8px_rgba(59,130,22,46,0.2)] transition'
                            >
                                {tech}
                            </span>
                        ))}
                        <div className='flex flex-col text-center my-5 py-3 justify-center gap-3 border-2 border-white/10 cursor-pointer rounded-xl '>
                        <p className='text-gray-200'>View Project</p>
                        <a href="https://github.com/ReelMei" className='flex justify-between items-center text-blue-400 transition-colors hover:text-white'>
                        <img src={project.image} alt="" />
                        </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
      </div>
    </section>
  )
}

export default Projects

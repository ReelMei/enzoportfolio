import React from 'react'


const About = () => {

  const skills = [
    'Html',
    'Javascript',
    'CSS',
    'Typescript',
    'React/Next.js',
    'TailwindCss',
    'Git/Github',
    'Node.js',
    'Framer Motion',
    'Clerk/Supabase Auth',
    'Zustand',
    'React-Routing',
  ]

  return (
    <section id='about' className='min-h-screen font-mono flex items-center justify-center py-0'>
        <div className='max-w-3xl mx-auto px-4'>
        <h2 className='max-w-3xl text-4xl font-extrabold mb-10 bg-gradient-to-r from-green-800 to-amber-600 bg-clip-text text-transparent text-center cursor-pointer'>About Me</h2>
        <div className='p-8 mb-6 rounded-xl border-white/10 border-2 hover:-translate-y-1 transition-all'>
          <p className='text-gray-200 mb-5 text-xl'>
            Hi I'm Enzo, an experienced web developer, working to produce impactful, leading-edge websites that engage customers and deliver business results. Well-versed in design standards and user preferences. Logical and results-driven web developer dedicated to building and optimizing user-focused websites for customers with various business objectives. Judicious and creative when crafting effective websites, apps and platforms to propel competitive advantage and revenue growth. Technically proficient and analytical problem solver with calm and focused demeanor. Proactive and goal-oriented professional with excellent time management and problem-solving skills. Known for reliability and adaptability, with swift capacity to learn and apply new skills. Committed to leveraging these qualities to drive team success and contribute to organizational growth...</p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5 '>
          <div className='rounded-xl p-6 hover:-translate-y-1 transition-all'>
            <h3 className='text-2xl text-center font-bold mb-8 cursor-pointer'>👜Skills</h3>
            <div className='flex justify-center flex-wrap gap-2'>
              {skills.map((skill, index) => (
                <span className='bg-blue-700/10 text-green-400 py-1 px-3 rounded-full font-semibold text-balance hover:bg-amber-900 hover:shadow-[9px_2px_8px_rgba(59,130,22,46,0.2)] transition' key={index}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className='p-6 hover:-translate-y-1 transition-all'>
            <h3 className='text-2xl text-center font-bold mb-8 cursor-pointer'>🎓Education</h3>
            <ul className='pl-5 list-disc list-inside text-green-600 items-center justify-center'>
              <li className='pb-2'>
                <strong>
                  <em>Web Development Certification</em>
                </strong> <br />
                  Genz-Star Hub (2023-2024)
              </li>
              <li>
                <b>Self-Taught/Project Based...</b>
              </li>
            </ul>
          </div>
        </div>

        <div className='p-6 hover:-translate-y-1 transition-all'>
            <h3 className='text-2xl text-center font-bold mb-8 cursor-pointer'>💻Work Experience</h3>
            <ul className='pl-5 list-disc list-inside text-gray-200 text-lg'>
              <li className='pb-2 list-none'>
                <strong className='text-amber-600 text-2xl'>
                  <em> Intern (Trachieds)</em>
                </strong>
                  <br />    <span className='text-gray-500 font-bold'>In Person | Febuary - May 2024</span> <br />
                  - Participated in workshops and presentations related to projects to gain knowledge. <br />
                  - Handle confidential information and documents with discretion and maintain their proper organization<br />
                  - Took Part in series of Hand-ons Project to boast my Skills<br />
                  - Acquire the neccesary Web development and excel in teamwork
              </li>
              <li className='pb-2 list-none'>
                <strong className='text-amber-600 text-2xl'>
                  <em> Frontend Developer (Xcart)</em>
                </strong>
                  <br />    <span className='text-gray-500 font-bold'> Remote | November -  Present</span> <br />
                  - Participated in Bringing a team to work together on the project. <br />
                  - Handle the Client side, Integrating the neccesary tools to Kickstart the project.<br />
                  - Build the codebase for the Clientside, Using React & Next.js To build the Codebase for the landing page, Features sections, Authentication pages.<br />
                  - Add Responsives to the webpage and make more interactive generating traffic..
              </li>
              <li className='pb-2 list-none'>
                <strong className='text-amber-600 text-2xl'>
                  <em> Frontend Developer (Kolekto.ng)</em>
                </strong>
                  <br />    <span className='text-gray-500 font-bold'> Remote | June -  Present</span> <br />
                  - Translated the UI design to modify the existing Landing Page, Hence making it more Interactive and Modern.. Worked on the landing features such as Navbar, Header, FAQ, Footer, About Us; Adding responsives to make more Interactive. <br />
                  - Handled the Create Collection section, Executing the Fixed and price Tier and making it more efficient.. Excute a neat DOM manipulation making the section more easy for user to operate.<br />
                  - Collaborated with the Backend team to build our own Authentication system using state management like Zustand.<br />
                  - Worked Efficiently in the Testing of the Features before Pushing to Production.. <br />
                  - Excellent Work Enviroment making use of  Git/Github to push my branch to staging..
              </li>
              <li className='pb-2 list-none'>
                <strong className='text-amber-600 text-2xl'>
                  <em> Senior Developer (Footyverse)</em>
                </strong>
                  <br />    <span className='text-gray-500 font-bold'>Remote | August - Present</span> <br />
                  - Participated in building teams for the project. <br />
                  - Ongoing Project.. 
              </li>
            </ul>
          </div>

      </div>
      
    </section>
  )
}

export default About

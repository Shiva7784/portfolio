import React from 'react'
import about from "../assets/about.png"

function AboutSection() {
    return (
        <section className='text-white mt-16 relative overflow-hidden' id='about'>
            <div className='max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 xl:px-16 relative z-10'>
                <div data-aos='fade-right'>
                    <h2 className='text-4xl md:text-5xl font-extrabold text-white mb-6'>
                        More <span className='text-primary'>About</span> Me
                    </h2>
                    <p className='text-gray-400 text-base lg:text-lg mb-10 leading-relaxed'>
                    I'm Shiva DS, a Full-Stack MERN Developer with a passion for building modern, scalable, and user-centric web applications. I specialize in React.js, Next.js, Node.js, Express.js, MongoDB, and TypeScript, turning ideas into seamless digital experiences.
                    <br></br>
                    <br></br>
                    Currently working as a Software Development Intern at Vtricks Technologies, I've developed AI-powered platforms, equipment rental systems, and streaming applications while gaining hands-on experience with REST APIs, authentication, payment integrations, and cloud deployment. I'm always eager to learn, tackle new challenges, and create software that delivers real value.
                    </p>
                    <div className='grid grid-cols-3 gap-6 max-w-xl'>
                        <div className='text-center rounded-2xl bg-[#111a3e] p-5 transition-all duration-300 border border-[#1f1641] hover:border-cyan-400'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>1</h3>
                            <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Clients</p>

                        </div>

                        <div className='text-center rounded-2xl bg-[#111a3e] p-5 transition-all duration-300 border border-[#1f1641] hover:border-cyan-400'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>+5</h3>
                            <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Projects</p>

                        </div>

                        <div className='text-center rounded-2xl bg-[#111a3e] p-5 transition-all duration-300 border border-[#1f1641] hover:border-cyan-400'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>1</h3>
                            <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Years</p>

                        </div>
                    </div>
                </div>
                <div className='mt-16 md:mt-0 flex justify-center lg:justify-end relative' data-aos='fade-left'>
                    <div className='relative w-64 h-64 md:w-96 md:h-120'>
                        <div className='absolute inset-0 z-0 rounded-full shadow-lg border border-primary translate-x-4 translate-y-4'> </div>
                            <div className='relative z-10 w-full h-full bg-[#111a3e] rounded-full overflow-hidden border border-[#1f1641]'>
                                <img src={about} alt='About'
                                className='w-full h-full object-cover transition-transform duration-500 hover:scale-110'
                                />

                            </div>
                    </div>

                </div>

            </div> 
        </section>
    )
}

export default AboutSection

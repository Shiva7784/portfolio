import React from 'react'
import proj1 from '../assets/proj1.png';
import proj2 from '../assets/proj2.png';
import proj3 from '../assets/proj3.png';
import proj4 from '../assets/proj4.png';
import projAI from '../assets/projAI.png';
import projFarm from '../assets/projFarm.png';
import Namma_trip from '../assets/Namma_trip.png';

function Projects() {
    const projects = [
        {
            id:1,
            image: proj1,
            title: 'Anime',
            desc: 'Modern Movie streaming app',
            tech: ['React','Node.js','MongoDB','Express']
        },
        {
            id:2,
            image: projFarm,
            title: 'Farm-connect',
            desc: 'Modern e-commerce solution for farming',
            tech: ['Next.js','Elastic search','MongoDB','Razorpay']
        },
        {
            id:3,
            image: projAI,
            title: 'AI Recipe Platform',
            desc: 'Modern AI chef , scaning , finding your favoriate dish',
            tech: ['Next js','strapi','NeonDB','Clerk']
        },
        {
            id:4,
            image: proj4,
            title: 'Samrudh bhoomi',
            desc: 'Modern enquiry webite for farming with admin and cms',
            tech: ['Next js','Fastify','MongoDB','Node js']
        },
        {
            id:5,
            image: Namma_trip,
            title: 'Namma_Trip',
            desc: 'Modern trip planning , booking tour package with admin',
            tech: ['React js','Express JS','MongoDB','Node js']
        },
    ]
    return (
        <section className='py-16 bg-gray-900' id='projects'>
            <div className='container mx-auto px-4 max-w-7xl'>
                <div className='text-center mb-10'>
                    <h2 className='text-4xl md:text-5xl font-extrabold text-white'>
                        Projects.
                    </h2>
                    <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'></div>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {projects.map((project) => (
                        <div key={project.id}
                        className='bg-gray-800 rounded-lg overflow-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 border hover:border-cyan-400 transition-all duration-300'
                        >
                            <img src={project.image} alt={project.title} 
                            className='w-full h-44 object-cover hover:opacity-90 transition-opacity duration-300'/>
                            <div className='p-4'>
                                <h3 className='text-lg font-semibold text-white hover:text-cyan-400 transition-colors'>
                                    {project.title}
                                </h3>
                                <p className='text-gray-400 text-sm mt-1'>
                                    {project.desc}
                                </p>
                                <div className='flex flex-wrap gap-1.5 mt-3'>
                                    {project.tech.map((tec,idx) => (
                                        <span key={idx} 
                                        className='text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-[#0d6efd]  hover:text-white transition-colors duration-300'>
                                            {tec}
                                        </span>
                                    ))}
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

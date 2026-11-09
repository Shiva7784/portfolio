import React, { useState } from 'react';
import {  
    ExternalLink, 
    Code2, 
    Sparkles, 
    ArrowRight,
    Eye,
    Star
} from 'lucide-react';
import proj_anime from '../assets/proj_anime.png';
import proj2 from '../assets/proj2.png';
import proj3 from '../assets/proj3.png';
import proj_samrudhbhoomi from '../assets/proj_samrudhbhoomi.png';
import projAI from '../assets/projAI.png';
import projFarm from '../assets/projFarm.png';
import Namma_trip from '../assets/Namma_trip.png';
import { SiGithub } from 'react-icons/si';
import project_placeholder from '../assets/project_placeholder.png'

function Projects() {
    const [filter, setFilter] = useState('all');

    const projects = [
        {
            id: 1,
            image: proj_anime,
            title: 'Anime Stream',
            desc: 'Modern movie streaming platform with personalized recommendations and seamless playback experience.',
            tech: ['React', 'Node.js', 'MongoDB', 'Express'],
            category: 'fullstack',
            github: 'https://github.com/Shiva7784/anime',
            live: 'https://anime-stream-online.vercel.app',
            featured: true
        },
        {
            id: 2,
            image: projFarm,
            title: 'Farm-Connect',
            desc: 'E-commerce solution for farming with AI-powered crop recommendations and real-time market prices.',
            tech: ['Next.js', 'Elastic Search', 'MongoDB', 'Razorpay','Typescript','Emotion CSS','Redux-toolkit','Cloudinary'],
            category: 'fullstack',
            github: 'https://github.com/Yashwanth1228/Farm-Connect',
            live: 'https://farmconnect-rental.vercel.app',
            featured: true
        },
        {
            id: 3,
            image: projAI,
            title: 'AI Recipe Platform',
            desc: 'Smart AI chef that scans ingredients and suggests personalized recipes based on your preferences.',
            tech: ['Next.js', 'Strapi', 'NeonDB', 'Clerk'],
            category: 'fullstack',
            github: 'https://github.com/Shiva7784/ai-recipe-platform',
            live: 'https://servd-recipe-ai-platform.vercel.app/',
            featured: false
        },
        {
            id: 4,
            image: proj_samrudhbhoomi,
            title: 'Samrudh Bhoomi',
            desc: 'Comprehensive farming enquiry platform with CMS and admin dashboard for managing agricultural data.',
            tech: ['Next.js', 'Fastify', 'MongoDB', 'Node.js','Typescript','Redux-Toolkit','cloudinary'],
            category: 'fullstack',
            github: 'https://github.com/Yashwanth1228/Samrudh-Bhoomi',
            live: 'https://samrudh-bhoomi-qt69.vercel.app/',
            featured: false
        },
        {
            id: 5,
            image: Namma_trip,
            title: 'Namma Trip',
            desc: 'Trip planning and tour package booking platform with integrated admin panel and payment gateway.',
            tech: ['React', 'Express', 'MongoDB', 'Node.js'],
            category: 'fullstack',
            github: 'https://github.com/Shiva7784/Namma_Trip',
            live: 'https://namma-trip.vercel.app/',
            featured: false
        },
        {
            id: 6,
            image: project_placeholder,
            title: 'Aquara',
            desc: 'Aquara is a visually stunning and interactive website that showcases the beauty of aquatic life through captivating animations and smooth scrolling effects.',
            tech: ['Next js','Typescript','Tailwind CSS','GSAP Animation','Lenis Scroll' ],
            category: 'frontend',
            github:'https://github.com/Shiva7784/aquara/',
            live: 'https://aquara-self.vercel.app/',
            featured: false
        },
        {
            id: 7,
            image: project_placeholder,
            title: 'bloom-flower-shop',
            desc: 'BLOOM is an editorial, scroll-driven landing page designed to feel like a high-fashion luxury botanical brand. The interaction model is driven by progressive user scrolling:',
            tech: ['Next js','Typescript','Tailwind CSS','GSAP Animation','Lenis Scroll','Lucide React'],
            category: 'frontend',
            github:'https://github.com/Shiva7784/bloom-flower-shop',
            live: 'https://bloom-flower-shop-nu.vercel.app/',
            featured: false
        },
        {
            id: 8,
            image: project_placeholder,
            title: 'Pyramid - Task Management System',
            desc: 'A premium full-stack Task Management System designed for the technical assessment task. It includes dynamic theme support, multiple accent color states, guest authentication with automatic database seeding, Kanban & list boards, subtasks management, and comments tracking.',
            tech: ['Next js','Typescript','Tailwind CSS','Lucide React','MongoDB'],
            category: 'fullstack',
            github:'https://github.com/Shiva7784/pyramid-task-manager/',
            live: 'https://pyramid-task-manager-yxgt.vercel.app/',
            featured: false
        },
        {
            id: 9,
            image: project_placeholder,
            title: 'lead-management-system',
            desc: 'A premium full-stack lead Management System designed for the managing the leads. It includes capturing the leads from google adds, facebook and interacting with the leads through whatsapp, calls , emails and booking a demo after that registering for the course.',
            tech: ['React js','Tailwind CSS','Express js','postgresql'],
            category: 'fullstack',
            github:'https://github.com/Shiva7784/lead-management-system',
            live: 'https://lead-management-system-3lwd.vercel.app/',
            featured: false
        },

    ];

    const categories = [
        { id: 'all', label: 'All Projects' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'backend', label: 'Backend' },
    ];

    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(p => p.category === filter);

    return (
        <section className='py-20 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden' id='projects'>
            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/3 rounded-full blur-3xl"></div>
            </div>

            <div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10'>
                {/* Header Section */}
                <div className='text-center mb-12' data-aos="fade-up">
                    <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 rounded-full px-4 py-1.5 mb-4">
                        <Sparkles size={16} className="text-cyan-400" />
                        <span className="text-xs font-medium text-cyan-300 uppercase tracking-wider">Portfolio</span>
                    </div>
                    
                    <h2 className='text-4xl sm:text-5xl font-extrabold text-white mb-3'>
                        Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
                    </h2>
                    
                    <p className='text-gray-400 max-w-2xl mx-auto text-sm sm:text-base'>
                        Explore my latest work showcasing innovative solutions and cutting-edge technologies
                    </p>
                    
                    <div className='w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mt-4 rounded-full'></div>
                </div>

                {/* Filter Buttons */}
                <div className='flex flex-wrap justify-center gap-3 mb-10' data-aos="fade-up" data-aos-delay="100">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`
                                px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
                                ${filter === cat.id 
                                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-105' 
                                    : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50 border border-gray-700'
                                }
                            `}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className='group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl hover:shadow-cyan-500/20'
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            {/* Featured Badge - Updated position */}
                            {project.featured && (
                                <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-cyan-500/30 flex items-center gap-1">
                                    <Star size={12} fill="currentColor" />
                                    Featured
                                </div>
                            )}

                            {/* Image & Overlay Container */}
                            <div className='relative overflow-hidden h-52 bg-gray-900'>
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1'
                                />
                                
                                {/* IMPROVED: High Visibility Dark Overlay */}
                                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6 z-10">
                                    {project.github && (
                                        <a 
                                            href={project.github} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-cyan-500 hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 border border-white/10 hover:border-transparent"
                                        >
                                            <SiGithub className="w-6 h-6 text-white" />
                                        </a>
                                    )}
                                    {project.live && (
                                        <a 
                                            href={project.live} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-cyan-500 hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 border border-white/10 hover:border-transparent"
                                        >
                                            <ExternalLink className="w-6 h-6 text-white" />
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Content Container */}
                            <div className='p-6 relative z-10 translate-y-0 group-hover:-translate-y-2 transition-transform duration-500'>
                                <div className='flex items-start justify-between mb-2'>
                                    <h3 className='text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300'>
                                        {project.title}
                                    </h3>
                                    <Code2 size={18} className="text-cyan-400/50 group-hover:text-cyan-400 transition-all duration-300 group-hover:rotate-12" />
                                </div>
                                
                                <p className='text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2'>
                                    {project.desc}
                                </p>
                                
                                {/* Tech Stack - Staggered Entry Animation */}
                                <div className='flex flex-wrap gap-2 mb-4'>
                                    {project.tech.map((tech, idx) => (
                                        <span 
                                            key={idx} 
                                            className={`
                                                text-xs px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full border border-gray-600/50 
                                                transition-all duration-500 opacity-0 translate-y-4
                                                group-hover:opacity-100 group-hover:translate-y-0
                                                hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-400/50
                                            `}
                                            style={{ transitionDelay: `${idx * 50}ms` }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* View Project Button */}
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-medium transition-all duration-300 group/btn"
                                >
                                    <span>View Project</span>
                                    <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                                </a>
                            </div>

                            {/* Animated Glow Border */}
                            <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 to-blue-400/20 blur-xl"></div>
                            </div>
                            
                            {/* Bottom Shine Line */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent group-hover:w-full transition-all duration-700"></div>
                        </div>
                    ))}
                </div>

                {/* View All Projects Button */}
                <div className='text-center mt-12' data-aos="fade-up">
                    <a 
                        href="https://github.com/Shiva7784" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/30 text-cyan-400 hover:text-white hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 group"
                    >
                        <Eye size={18} />
                        <span>View All Projects</span>
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Projects;
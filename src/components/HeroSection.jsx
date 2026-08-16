import { Download, ArrowRight, MapPin, Briefcase, Globe, Code } from 'lucide-react';
import React from 'react';
import hero from "../assets/hero.png";

function HeroSection() {
    return (
        <section className='relative w-full min-h-screen overflow-hidden' data-aos='zoom-in-up'>
            {/* Background Glow Effects */}
            <div className='absolute top-0 inset-x-0 h-64 flex items-start'>
                <div className='h-24 w-2/3 bg-gradient-to-br from-[#0c7fac] blur-2xl opacity-40'></div>
                <div className='h-20 w-3/4 bg-gradient-to-r from-[#289eff] opacity-40 blur-2xl'></div>
            </div>
            
            <div className='absolute -bottom-20 -right-20 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-3xl'></div>
            <div className='absolute -top-20 -left-20 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-3xl'></div>

            <div className='w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative'>
                <div className='grid lg:grid-cols-2 gap-12 xl:gap-16 relative  min-h-[500px] items-center'>
                    
                    {/* LEFT COLUMN - Content */}
                    <div className="flex flex-col justify-center order-2 lg:order-1">
                        {/* Badge */}
                        <div className="flex justify-center lg:justify-start">
                            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 backdrop-blur-xl shadow-[0_0_30px_rgba(6,182,212,.15)]">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                                Available for Opportunities
                            </div>
                        </div>

                        {/* Heading */}
                        <h1 className="mt-6 text-center lg:text-left text-white font-black leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-5xl">
                            Hi, I'm{" "}
                            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                Shiva D S
                            </span>
                            <span className="inline-block ml-3 animate-bounce">
                                👋
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="mt-6 max-w-2xl text-center lg:text-left text-base sm:text-lg leading-relaxed text-gray-300">
                            I'm a <span className="text-white font-semibold">Full Stack MERN Developer</span> passionate about building scalable, high-performance web applications. I specialize in React, Next.js, Node.js, Express.js, MongoDB, and TypeScript, transforming ideas into fast, secure, and user-friendly digital experiences.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
                            {/* Hire Me Button */}
                            <button className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 font-semibold text-white">
                                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-transform duration-500 group-hover:scale-105"></span>
                                <span className="relative z-10">Hire Me</span>
                                <ArrowRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>

                            {/* Download Resume Button */}
                            <a
                                href="/Shiva_DS_Resume.pdf"
                                download
                                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cyan-400 px-8 py-4 font-semibold text-cyan-400 transition-all duration-300 hover:border-transparent hover:text-white hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(6,182,212,.25)]"
                            >
                                <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-transform duration-500 group-hover:scale-x-100"></span>
                                <Download size={20} className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                                <span className="relative z-10">Download Resume</span>
                            </a>
                        </div>

                        {/* Availability Info */}
                        <div className="mt-8 flex justify-center lg:justify-start">
                            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                                <div className="flex items-center gap-1.5">
                                    <MapPin size={16} className="text-cyan-400" />
                                    <span>Bangalore, India</span>
                                </div>
                                <span className="hidden sm:block text-cyan-500">•</span>
                                <div className="flex items-center gap-1.5">
                                    <Briefcase size={16} className="text-cyan-400" />
                                    <span>Full-Time</span>
                                </div>
                                <span className="hidden sm:block text-cyan-500">•</span>
                                <div className="flex items-center gap-1.5">
                                    <Globe size={16} className="text-cyan-400" />
                                    <span>Remote</span>
                                </div>
                                <span className="hidden sm:block text-cyan-500">•</span>
                                <div className="flex items-center gap-1.5">
                                    <Code size={16} className="text-cyan-400" />
                                    <span>Freelance</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - Image */}
                    <div className="flex justify-center items-center order-1 lg:order-2">
                        <div className="relative flex items-center justify-center w-full max-w-md mx-auto lg:max-w-none">
                            {/* Glow behind image */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="h-[350px] w-[350px] rounded-full bg-cyan-500/20 blur-[100px]"></div>
                            </div>

                            {/* Floating decoration dots */}
                            <div className="absolute -top-4 -right-4 h-4 w-4 rounded-full bg-cyan-400/50 blur-sm animate-pulse"></div>
                            <div className="absolute -bottom-4 -left-4 h-3 w-3 rounded-full bg-blue-400/50 blur-sm animate-pulse"></div>
                            <div className="absolute top-1/2 -right-8 h-2 w-2 rounded-full bg-cyan-300/40 blur-sm"></div>
                            <div className="absolute bottom-1/4 -left-6 h-2 w-2 rounded-full bg-blue-300/40 blur-sm"></div>

                            {/* Image Container */}
                            <div className="relative z-10 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] border-2 border-cyan-400/80 p-2 shadow-[0_0_40px_rgba(6,182,212,.25)] transition-all duration-500 hover:scale-105 hover:rotate-1">
                                <img
                                    src={hero}
                                    alt="Shiva D S - Full Stack Developer"
                                    className="h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] object-cover"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 animate-bounce">
                <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span>
                <div className="w-5 h-8 rounded-full border-2 border-cyan-400/30 flex justify-center">
                    <div className="w-1 h-2 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
                </div>
            </div> */}
        </section>
    );
}

export default HeroSection;
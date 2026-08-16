import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react'
import React from 'react'

function Certificates() {
    const certifications = [
        {
          id: 1,
          title: "Full-Stack Web Development",
          issuer: "Prinston Smart Engineers",
          date: "March 2025",
          link: "/certificates/prinston_certificate.pdf",
          desc: "Completed a comprehensive Full-Stack Web Development program focused on building modern web applications using frontend and backend technologies, with practical project development experience.",
        },
        {
          id: 2,
          title: "Foundation Course on IR4.0 Technologies",
          issuer: "TechSaksham",
          date: "2025",
          link: "/certificates/Shiva D S_Foundation course on IR4.0 Technologies (1).pdf",
          desc: "Completed foundational training in Industry 4.0 technologies, covering concepts related to Artificial Intelligence, IoT, Cloud Computing, Data Analytics, and emerging digital technologies.",
        },
        {
          id: 3,
          title: "Full-Stack Development Program",
          issuer: "NoviTech R&D Pvt. Ltd",
          date: "September 2025",
          link: "/certificates/NoviTech_certificate.pdf",
          desc: "Successfully completed an intensive development program focused on full-stack web application development, gaining practical experience with modern frontend, backend, database, and API technologies.",
        },
        {
          id: 4,
          title: "Full-Stack Development Internship",
          issuer: "Vtricks Technologies",
          date: "May 2026",
          link: "/certificates/Vtricks_certificate.pdf",
          desc: "Completed a hands-on full-stack development internship involving real-world application development, frontend and backend integration, database management, REST APIs, and modern web development practices.",
        },
      ];
        

    
    return (
        <section className='text-white py-20 ' id='certificates'>
            <div className='max-w-7xl px-6 mx-auto lg:px-16'>
                <div className='mb-16'>
                    <p className='text-primary text-sm uppercase tracking-widest mb-2 font-semibold'>Achievements</p>
                    <h2 className='text-4xl md:text-5xl font-extrabold text-white'>
                        Certifications
                    </h2>

                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:mx-44'>
                {certifications.map((cert) => (
                    <div key={cert.id} data-aos='zoom-in' 
                    className='group relative bg-[#111a3e] border border-[#1f1641] p-6 rounded-2xl transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)] '
                    >
                        <div className='absolute -top-4 -right-4 bg-primary p-3 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform'>
                            <Award className='text-white' size={24}/>
                        </div>
                        <div className='flex items-center gap-4 mb-4 text-xs text-gray-400'>
                            <span className='flex items-center gap-1'>
                                <ShieldCheck size={14}
                                className='text-primary'/>
                                {cert.issuer}
                            </span>
                            <span className='flex items-center gap-1'>
                                <Calendar size={14}/>
                                {cert.date}
                            </span>
                        </div>
                        <h3 className='text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors'>
                            {cert.title}
                        </h3>
                        <p className='text-gray-400 text-sm mb-6 line-clamp-2'>
                            {cert.desc}
                        </p>
                        <a href={cert.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-white transition-colors border-b border-transparent hover:border-white pb-1'
                        >
                            View Certificate <ExternalLink size={14}/>
                        </a>
                    </div>

                ))}

            </div>
        </section>
    )
}

export default Certificates

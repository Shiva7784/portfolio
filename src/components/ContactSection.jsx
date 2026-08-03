import React, { useState } from 'react'
import { FaEnvelope, FaLinkedin, FaMapMarkedAlt, FaPhone } from 'react-icons/fa'
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import toast from 'react-hot-toast';

function ContactSection() {
    const contactInfo = [
        {
          id: 1,
          icon: FaEnvelope,
          title: "Email",
          value: "shivads324@gmail.com",
          link: "mailto:shivads324@gmail.com",
        },
        {
          id: 2,
          icon: FaPhone,
          title: "Phone",
          value: "+91 63617 58853",
          link: "tel:+916361758853",
        },
        {
          id: 3,
          icon: FaLinkedin,
          title: "LinkedIn",
          value: "linkedin.com/in/shivads324/",
          link: "https://www.linkedin.com/in/shivads324/",
        },
        {
          id: 4,
          icon: FaMapMarkedAlt,
          title: "Location",
          value: "Rajajinagar, Bangalore, Karnataka, India",
          link: null,
        },
      ];

      const form = useRef();
      const [loading, setLoading] = useState(false);

const sendEmail = (e) => {
  e.preventDefault();

  if (loading) return;

  setLoading(true);

  const toastId = toast.loading("Sending message...", {
    style: {
      borderRadius: "12px",
      background: "#0f172a",
      color: "#fff",
      border: "1px solid #06b6d4",
    },
  });

  emailjs
    .sendForm(
      "service_7kvbfps",
      "template_fy750ah",
      form.current,
      "9BHmq8_oxENJMuxl4"
    )
    .then(() => {
      toast.success("Message sent successfully! 🚀", {
        id: toastId,
        duration: 4000,
        style: {
          borderRadius: "12px",
          background: "#0f172a",
          color: "#fff",
          border: "1px solid #06b6d4",
        },
      });

      form.current.reset();
    })
    .catch((error) => {
      console.error(error);

      toast.error("Failed to send message!", {
        id: toastId,
        duration: 4000,
        style: {
          borderRadius: "12px",
          background: "#7f1d1d",
          color: "#fff",
          border: "1px solid #ef4444",
        },
      });
    })
    .finally(() => {
      setLoading(false);
    });
};
    return (
        <section className='py-20 bg-gray-900' id='contact'>
            <div className='container mx-auto px-4 max-w-6xl'>
                <div className='text-center mb-12'>
                    <h2 className='text-3xl md:text-5xl font-extrabold text-white mb-2'>
                        Let's Connect
                    </h2>
                    <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'></div>
                </div>
                <div className='grid md:grid-cols-2 gap-8'>
                    <div>
                    <p className="text-gray-400 leading-8 mb-8">
I'm always interested in discussing new opportunities, collaborating on exciting
projects, or connecting with fellow developers. Whether you have a project in
mind, a job opportunity, or simply want to say hello, feel free to reach out.
I'll get back to you as soon as possible.
</p>
                        <div className='space-y-6'>
                            {contactInfo.map((info) => {
                                const Icon = info.icon;
                                return (
                                    <div key={info.id}
                                className='flex items-center gap-4 group'>
                                    <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors'>
                                        <Icon size={18} className='text-primary'/>
                                    </div>
                                    <div>
                                        <h4 className='text-white font-medium text-sm'>
                                            {info.title}

                                        </h4>
                                        {info.link ? (
                                            <a href={info.link}
                                            className='text-gray-400 text-sm hover:text-primary transition-colors'
                                            target={info.title === 'Location' ? '_self' : '_blank'}
                                            rel={info.title === 'Location' ? '' : 'noopener noreferrer'}>
                                                {info.value}
                                            </a>
                                        ) : (
                                            <p className='text-gray-400 text-sm'>
                                                {info.value}
                                            </p>
                                        )}
                                    </div>

                                </div>

                                )
                            })}

                        </div>
                    </div>
                    {/* Contact Form  */}
                    <div className='bg-gray-800 rounded-lg p-6'>
                    <form ref={form} onSubmit={sendEmail}>
                    <div className="mb-4">
<label className="text-white block mb-2 text-sm">
Name
</label>

<input
name="name"
type="text"
placeholder='your name'
required
className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
/>

</div>
                            <div className='mb-4'>
                                <label htmlFor='email'
                                className='text-white block mb-2 text-sm font-medium'>
                                    Email
                                </label>
                                <input
  type="email"
  id="email"
  name="email"
  placeholder="your@email.com"
  required
  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
/>
                            </div>
                            <div className='mb-6'>
                                <label htmlFor='message'
                                className='text-white block mb-2 text-sm font-medium'>
                                    Message
                                </label>
                                <textarea
  id="message"
  name="message"
  rows={5}
  required
  placeholder="Your Message..."
  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
/>
                            </div>
                            <button
  type="submit"
  disabled={loading}
  className="
    w-full
    px-6
    py-3
    rounded-lg
    bg-cyan-500
    text-white
    font-semibold
    transition-all
    duration-300
    hover:bg-cyan-400
    disabled:opacity-60
    disabled:cursor-not-allowed
  "
>
  {loading ? "Sending..." : "Send Message"}
</button>
                        </form>

                    </div>
                </div>

            </div>
            
        </section>
    )
}

export default ContactSection

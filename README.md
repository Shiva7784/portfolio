# ⚡ Shiva D S — Full Stack Developer Portfolio

<div align="center">

  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

  <p align="center">
    A modern, high-performance personal developer portfolio showcasing full-stack projects, technical expertise, work experience, and verified certifications.
  </p>

  <p align="center">
    <a href="#-project-preview">View Demo</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-featured-projects">Projects</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-contact--connect">Contact</a>
  </p>

</div>

---

## 📸 Project Preview

<div align="center">
  <img src="./public/screenshot.png" alt="Shiva D S Portfolio Preview" width="100%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);" />
</div>

---

## 🌟 Overview

This repository contains the source code for the personal portfolio of **Shiva D S**, a **Full Stack MERN Developer** based in Bangalore, India. 

Designed with a sleek cyberpunk-inspired dark theme, fluid AOS animations, responsive layouts, and interactive components, the portfolio serves as a central hub highlighting real-world web applications, production-level engineering experience, academic achievements, and direct communication channels.

---

## ✨ Key Features

- **🎨 Modern Dark UI & Micro-Interactions**: Built using Tailwind CSS v4 with custom cyan accent palettes (`#06a2c2`), glowing backdrop blurs, and animated badge indicators.
- **📱 Fully Responsive Design**: Seamless adaptive layout across ultra-wide monitors, laptops, tablets, and smartphones, with a dedicated mobile drawer navigation.
- **🚀 Animated on Scroll (AOS)**: Smooth entrance transitions and scroll-driven visibility enhancements across all portfolio sections.
- **💼 Interactive Project Showcase**: Filterable project gallery with live demo links, source code repositories, and technology badges.
- **🛠️ Technical Skill Matrix**: Categorized tech stack breakdown spanning Frontend, Backend, Database, Cloud & DevOps, and Developer Tools.
- **📜 Verified Certifications & Education**: Direct links to view verified PDF certificates and academic milestones.
- **📩 Functional EmailJS Contact Form**: Client-side contact form powered by `@emailjs/browser` with validation, asynchronous sending, and customized `react-hot-toast` notifications.
- **📄 Instant Resume Access**: Direct resume download button integrated with the asset pipeline.

---

## 🛠️ Tech Stack

### **Frontend & Architecture**
- **Core Library**: [React 19](https://react.dev/) (`^19.2.7`)
- **Build Tooling**: [Vite 8](https://vitejs.dev/) (`^8.1.1`) for Lightning-fast Hot Module Replacement (HMR)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite`
- **Component Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Animations**: [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/)
- **User Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **Email Service**: [@emailjs/browser](https://www.emailjs.com/)

### **Developer Skillset Highlighted**
| Domain | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Redux Toolkit |
| **Backend** | Node.js, Express.js, Fastify, REST APIs, JWT Authentication, Clerk |
| **Databases** | MongoDB, MySQL, NeonDB |
| **Cloud & DevOps** | Vercel, Netlify, Render, Cloudinary |
| **Tools** | Git, GitHub, Postman, VS Code |

---

## 🚀 Featured Projects

| Project | Tech Stack | Description | Links |
| :--- | :--- | :--- | :---: |
| **Anime Stream** | React, Node.js, Express, MongoDB | Full-stack anime streaming platform featuring personalized recommendations, dynamic search, and seamless playback. | [Live Demo](https://anime-stream-online.vercel.app) • [GitHub](https://github.com/Shiva7784/anime) |
| **Farm-Connect** | Next.js, Elasticsearch, MongoDB, Razorpay, TypeScript, Redux Toolkit | Agri-tech e-commerce platform offering equipment rental workflows, AI-powered crop suggestions, and integrated payment gateway. | [Live Demo](https://farmconnect-rental.vercel.app) • [GitHub](https://github.com/Yashwanth1228/Farm-Connect) |
| **AI Recipe Platform** | Next.js, Strapi, NeonDB, Clerk | Smart AI chef application that analyzes on-hand ingredients to generate tailored recipes and nutritional insights. | [Live Demo](https://servd-recipe-ai-platform.vercel.app/) • [GitHub](https://github.com/Shiva7784/ai-recipe-platform) |
| **Samrudh Bhoomi** | Next.js, Fastify, MongoDB, Cloudinary | Agricultural enquiry and resource portal with a dedicated administrative content management system. | [Live Demo](https://samrudh-bhoomi-qt69.vercel.app/) • [GitHub](https://github.com/Yashwanth1228/Samrudh-Bhoomi) |
| **Namma Trip** | React, Express, Node.js, MongoDB | Comprehensive travel booking and trip curation portal equipped with an admin dashboard and payment integration. | [Live Demo](https://namma-trip.vercel.app/) • [GitHub](https://github.com/Shiva7784/Namma_Trip) |

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   ├── certificates/        # Verified PDF certificates
│   ├── favicon.svg          # Portfolio favicon
│   ├── icons.svg            # SVG iconography
│   ├── screenshot.png       # Live portfolio preview screenshot
│   └── Shiva_DS_Resume.pdf  # Downloadable developer resume
├── src/
│   ├── assets/              # UI graphics, hero images & project screenshots
│   ├── components/
│   │   ├── AboutSection.jsx    # Developer biography & career highlights
│   │   ├── Certificates.jsx    # Certification cards with view links
│   │   ├── ContactSection.jsx  # EmailJS-backed contact form & contact cards
│   │   ├── Education.jsx       # Educational timeline & degree details
│   │   ├── Experience.jsx      # Work experience timeline & interactive tech matrix
│   │   ├── Footer.jsx          # Copyright footer
│   │   ├── Header.jsx          # Sticky header & responsive mobile navigation
│   │   ├── HeroSection.jsx     # Hero headline, CTA buttons, availability badges
│   │   └── Projects.jsx        # Project gallery with category filters
│   ├── App.css              # Custom global styles
│   ├── App.jsx              # Main layout assembler & AOS initialization
│   ├── index.css            # Tailwind CSS configuration & root variables
│   └── main.jsx             # React DOM root render & Toaster provider
├── eslint.config.js         # ESLint configuration
├── index.html               # Main HTML entry point
├── package.json             # Project dependencies & scripts
├── vite.config.js           # Vite & Tailwind CSS bundler configuration
└── README.md                # Project documentation
```

---

## ⚡ Getting Started

Follow the steps below to run the portfolio locally on your machine.

### **Prerequisites**
- **Node.js**: v18.0.0 or higher ([Download Node.js](https://nodejs.org/))
- **npm** (comes with Node.js) or **pnpm** / **yarn**

### **1. Clone the Repository**
```bash
git clone https://github.com/Shiva7784/portfolio.git
cd portfolio
```

### **2. Install Dependencies**
```bash
npm install
```

### **3. Start Development Server**
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### **4. Build for Production**
```bash
npm run build
```
This generates optimized static assets in the `dist/` directory ready for deployment.

### **5. Preview Production Build**
```bash
npm run preview
```

---

## ⚙️ Configuration (EmailJS Setup)

To configure the contact form for your own email account:
1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Create an **Email Service** and an **Email Template**.
3. Update the credentials in [src/components/ContactSection.jsx](file:///c:/Users/Deepa%20DS/Desktop/My-projects/portfolio/src/components/ContactSection.jsx#L59-L64):
   ```javascript
   emailjs.sendForm(
     "YOUR_SERVICE_ID",
     "YOUR_TEMPLATE_ID",
     form.current,
     "YOUR_PUBLIC_KEY"
   )
   ```

---

## 📬 Contact & Connect

**Shiva D S**  
*Full Stack MERN Developer* — Bangalore, Karnataka, India

- 📧 **Email**: [shivads324@gmail.com](mailto:shivads324@gmail.com)
- 📞 **Phone**: [+91 63617 58853](tel:+916361758853)
- 💼 **LinkedIn**: [linkedin.com/in/shivads324](https://www.linkedin.com/in/shivads324/)
- 🐙 **GitHub**: [github.com/Shiva7784](https://github.com/Shiva7784)

---

<div align="center">
  <sub>Designed & Developed with ❤️ by <b>Shiva D S</b></sub>
</div>

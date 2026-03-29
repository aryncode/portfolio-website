export const myProjects = [
  {
    id: 1,
    title: "Gym Website",
    description:
      "Gym website with a working contact system where users can send messages directly to the admin email. The project also includes a BMI calculator and demonstrates how frontend and backend communicate through APIs.",
    subDescription: [
      "Built the frontend using React and Vite with Tailwind CSS to create a responsive gym website interface.",
      "Implemented a BMI calculator on the frontend that calculates body mass index instantly based on user input.",
      "Developed a backend server using Node.js and Express to handle API requests from the contact form.",
      "Integrated Nodemailer to send emails directly to the admin inbox when a user submits the contact form.",
      "Used Axios for API communication between React frontend and Express backend, with environment variables and CORS configuration for secure server setup."
    ],
    href: "https://gym-website-one-gules.vercel.app/",
    logo: "",
    image: "/assets/projects/gymapp.png",
    tags: [
      {
        id: 1,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Node.js",
        path: "/assets/logos/nodejs.svg",
      },
      {
        id: 3,
        name: "ExpressJs",
        path: "/assets/logos/expressjs.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 2,
    title: "Employee Management System",
    description:
      "A premium Employee Management System with dual dashboards for administrators and employees, focusing on task management, performance tracking, and a modern UI experience.",
    subDescription: [
      "Built a dual-dashboard system for Admin and Employees with separate authentication and session persistence.",
      "Implemented task management features including task creation, assignment, status tracking, and deadline management.",
      "Developed a modern React frontend with Tailwind CSS featuring glassmorphism UI and responsive design.",
      "To access the project, Admin login email is badesahab@admin.com and Employee login email format is [employee name]@me.com (example: aryan@me.com), and the password for admin and all employees is 123.",
    ],
    href: "https://ems-project-sandy.vercel.app/",
    logo: "",
    image: "/assets/projects/ems-system.png",
    tags: [
      {
        id: 1,
        name: "Javascript",
        path: "/assets/logos/JavaScript.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 4,
        name: "Vite",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
  {
    id: 3,
    title: "3D Interactive Developer Portfolio (This One)",
    description:
      "A modern, interactive 3D developer portfolio built with React 19, Three.js, and Tailwind CSS 4.",
    subDescription: [
      "Built a mouse-responsive 3D hero section using React Three Fiber and Drei for immersive user interaction.",
      "Integrated an interactive Cobe globe and smooth UI animations using Framer Motion.",
      "Designed a fully responsive dark UI optimized across mobile, tablet, and desktop viewports.",
      "Implemented a functional contact form using EmailJS with frontend-only architecture.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/portfolio.png",
    tags: [
      {
        id: 1,
        name: "Javascript",
        path: "/assets/logos/JavaScript.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "Three.js",
        path: "/assets/logos/threejs.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 4,
    title: "E-Commerce Website",
    description:
      "An ongoing e-commerce website project with a focus on user experience and product management.",
    subDescription: [
      "This is an ongoing e-commerce website project that will have a backend server using Node.js and Express.js.",
      "Will have a database using MongoDB to store user information, product details, and order history.",
      "Will have user authentication and authorization using JWT tokens.",
      "Will have a shopping cart feature with persistent storage.",
      "Will have a payment gateway integration for secure online payments.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/t-shirt.png",
    tags: [
      {
        id: 1,
        name: "Javascript",
        path: "/assets/logos/JavaScript.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "Node.js",
        path: "/assets/logos/nodejs.svg",
      },
      {
        id: 4,
        name: "ExpressJs",
        path: "/assets/logos/expressjs.svg",
      },
      {
        id: 5,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 6,
        name: "MongoDB",
        path: "/assets/logos/mongodb.svg",
      },
    ],
  },
];

export const mySocials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/+918076064090",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/aryan-agrawal-673bb13a4/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/aryan_jsx/?hl=en",
    icon: "/assets/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "Full Stack Developer (Trainee)",
    job: "Ducat School of AI",
    date: "2025-Present",
    contents: [
      "Completed hands-on MERN Stack development training covering React, Node.js, Express.js, and MongoDB.",
      "Built a responsive Gym Website using the MERN stack focusing on backend logic, API design, and frontend-backend communication.",
      "Developed an Employee Management System with separate Admin and Employee dashboards, React Context API for global state, and LocalStorage for data persistence.",
      "Built a 3D interactive portfolio using React 19, Three.js, React Three Fiber, and Framer Motion with a functional EmailJS contact form.",
    ],
  },
  {
    title: "Aspiring Web Developer",
    job: "Self-Learning & Certifications",
    date: "2024-Present",
    contents: [
      "Completed The Complete Full-Stack Web Development Bootcamp by Dr. Angela Yu.",
      "Completed Data Quality Fundamentals certification by Sid Inf.",
      "Continuously expanding expertise in backend development, REST APIs, authentication, and modern JavaScript frameworks.",
    ],
  },
  {
    title: "B.Tech Student",
    job: "Maharaja Agrasen Institute of Technology",
    date: "2020-2024",
    contents: [
      "Pursued Electrical and Electronics Engineering, building a strong foundation in problem-solving and analytical thinking.",
      "Developed interest in software development and web technologies alongside core engineering coursework.",
    ],
  },
  
];
export const reviews = [
  {
    name: "Google",
    username: "@google",
    body: "We want him.",
    img: "https://robohash.org/google",
  },
  {
    name: "Microsoft",
    username: "@microsoft",
    body: "Not in this birth @google",
    img: "https://robohash.org/microsoft",
  },
  {
    name: "Facebook",
    username: "@facebook",
    body: "Lets make him the CEO.",
    img: "https://robohash.org/facebook",
  },
  {
    name: "Adobe",
    username: "@adobe",
    body: "We work with him.",
    img: "https://robohash.org/adobe",
  },
  {
    name: "Nvidia",
    username: "@nvidia",
    body: "Sending free GPUs.",
    img: "https://robohash.org/nvidia",
  },
  {
    name: "Sony",
    username: "@sony",
    body: "We hope he doesn't work with google and facebook.",
    img: "https://robohash.org/sony",
  },
  {
    name: "Netflix",
    username: "@netflix",
    body: "We want to make a movie on you.",
    img: "https://robohash.org/netflix",
  },
  {
    name: "Amazon",
    username: "@amazon",
    body: "$100K per day or per hour?",
    img: "https://robohash.org/amazon",
  },
];
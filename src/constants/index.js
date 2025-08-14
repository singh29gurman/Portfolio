import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  git,
  carrent,
  jobit,
  tripguide,
  primathon,
  avataar,
  digital,
  next,
  native,
  nest,
  sql,
  aws,
  pineLabs,
  java,
  springboot,
  flutter
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id:"work",
    title:"Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "ReactJs Developer",
    icon: backend,
  },
  {
    title: "NextJs Developer",
    icon: creator,
  },
  {
    title: "Web Developer",
    icon: web,
  },
];

const introduction = "Self-taught frontend software developer with 2 years of experience, specializing in high-performance, scalable React and React-Native applications. Proficient in modern mono-repo architecture (Nx, Yarn Workspaces), code quality tools (ESLint, Prettier). Skilled at identifying performance bottlenecks, optimizing rendering, and ensuring cross-browser compatibility.";

const technologies = [
  {
    name: "React Native",
    icon: native,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: next,
  },
  {
    name: "JavaScript & TypeScript",
    icon: javascript,
  },
  {
    name: "CSS/SCSS",
    icon: css,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Flutter & Dart",
    icon: flutter,
  },
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "Git & Github",
    icon: git,
  },
  {
    name: "Firebase/Mixpanel",
    icon: redux,
  },
];

const experiences = [
  {
    title: "SDE - 1",
    company_name: "Primathon Technology Pvt. Ltd.",
    icon: primathon,
    iconBg: "#fff",
    date: "April 2024 - Present",
    points: [
      "Built a template app and a reusable React Native SDK (npm package) for Zinrelo, enabling seamless integration and backend-driven customization of Zinrelo features across multiple child apps.",
      "Led development of Mumble Journal, the company’s first AI-powered D2C journaling app built with React Native, now live on the App Store.",
      "Revamped Primathon website with Next.js and Framer Motion, boosting performance, UI, and animations, increasing business reach by 15%.",
      "Engineered Samwaad, an MVP chatbot app built with React Native, enhancing real-world communication skills through interactive, cross-platform scenarios.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company_name: "Primathon Technology Pvt. Ltd.",
    icon: primathon,
    iconBg: "#fff",
    date: "August 2023 - March 2024",
    points: [
      "Developed Izhal Garages, a bilingual (English/Arabic) garage marketplace app using React Native and React, with live deployment on the App Store and Play Store.",
      "Built a ReactJS admin panel for PowerCred using ApexCharts and SCSS, boosting business efficiency by 20% and simplifying the loan approval process.",
    ],
  },
  {
    title: "SDE - Intern",
    company_name: "Primathon Technology Pvt. Ltd.",
    icon: primathon,
    iconBg: "#fff",
    date: "March 2023 - July 2023",
    points: [
      "Collaborated with Elevation Capital as Staff Augmentation, creating new product pages using React-JSS to elevate client engagement.",
      "Launched the Primathon Academy website for the company’s second education vertical, using Next.js and Tailwind CSS to deliver a responsive and user-centric design.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Mumble Journal",
    description:
      "The company’s first AI-powered D2C journal app built with React Native, now live on the App Store.",
    tags: [
      {
        name: "react-native",
        color: "blue-text-gradient",
      },
      {
        name: "AI",
        color: "green-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
    url:"https://apps.apple.com/in/app/mumble-journal/id6639614466",
  },
  {
    name: "Izhal Garages Mobile App",
    description:
      "A bilingual (English/Arabic) garage marketplace app using React Native with live deployment on the App Store and Play Store.",
    tags: [
      {
        name: "react-native",
        color: "blue-text-gradient",
      },
      {
        name: "bilingual",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
    url:"https://apps.apple.com/us/app/izhal/id1632321334",
  },
  {
    name: "Izhal Garage Portal",
    description:
      "A bilingual (English/Arabic) garage portal built using Flutter",
    tags: [
      {
        name: "flutter",
        color: "blue-text-gradient",
      },

      {
        name: "bilingual",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
    url:"https://garage.izhal.co/",
  },
];

export { services, introduction, technologies, experiences, testimonials, projects };

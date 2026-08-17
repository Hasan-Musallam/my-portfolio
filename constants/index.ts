import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "Flutter",
    image: "flutter.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Dart",
    image: "dart.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Python",
    image: "python.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Git",
    image: "git.svg",
    width: 80,
    height: 80,
  },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/hassan-musallam/",
  },
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/Hasan-Musallam",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "Flutter",
    image: "flutter.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Dart",
    image: "dart.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material Design",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "REST APIs",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "ASP.NET",
    image: "dotnet.svg",
    width: 70,
    height: 70,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "Python",
    image: "python.svg",
    width: 70,
    height: 70,
  },
  {
    skill_name: "C/C++",
    image: "cpp.svg",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Git",
    image: "git.svg",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Linux",
    image: "linux.svg",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "PHP",
    image: "php.svg",
    width: 60,
    height: 60,
  },
] as const;

export const PROJECTS = [
  {
    title: "ServiJo – Home Services Marketplace",
    description:
      "A comprehensive Flutter-based home services marketplace that connects users with service providers. Features include service browsing, booking management, real-time notifications, user authentication via Firebase, and a responsive cross-platform UI with Material Design.",
    image: "/projects/project-1.png?v=2",
    link: "https://github.com/KaramAlali33/ServiJo",
  },
  {
    title: "Fashion E-Commerce App",
    description:
      "A sleek and modern Flutter clothing store application featuring product catalogs, shopping cart functionality, secure checkout, and personalized user experiences. Built with Firebase backend integration, Cloud Firestore for data management, and responsive UI design.",
    image: "/projects/project-2.png?v=2",
    link: "https://github.com/Hasan-Musallam/Fashion--App",
  },
  {
    title: "Azkar & Quran App",
    description:
      "A beautifully designed Flutter application for religious content, offering Quran reading, daily Azkar reminders, and prayer time tracking. Features offline support, customizable themes, and an intuitive Material Design interface for an enriching user experience.",
    image: "/projects/project-3.png?v=2",
    link: "https://github.com/Hasan-Musallam/flutter-azkar-project",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/Hasan-Musallam",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/hassan-musallam/",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/hassan-musallam/",
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/Hasan-Musallam",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Learning about me",
        icon: null,
        link: "#about-me",
      },
      {
        name: "My Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "Contact Me",
        icon: null,
        link: "mailto:hasanmusallam21@gmail.com",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/Hasan-Musallam",
};

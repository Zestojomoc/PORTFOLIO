export type ProjectCategory = "All" | "Systems" | "Web Apps" | "Utilities";

export interface ProjectItem {
  name: string;
  type: string;
  desc: string;
  image: string;
  link: string;
  index: string;
  category: Exclude<ProjectCategory, "All">;
  tags: [string, string, string];
  hostLabel: string;
}

export const CATEGORIES: ProjectCategory[] = [
  "All",
  "Systems",
  "Web Apps",
  "Utilities",
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "SHM",
    type: "Structural Health Monitoring System",
    desc: "A centralized web-based system for monitoring structural health, identifying dynamic properties, and evaluating inter-story drift of the Science and Technology Building using Raspberry shake 4D.",
    image: "/SHMImage.png",
    link: "https://my-django-app-latest-zvea.onrender.com/",
    index: "01",
    category: "Systems",
    tags: ["Django", "Raspberry Shake 4D", "Monitoring"],
    hostLabel: "my-django-app-latest-zvea.onrender.com",
  },
  {
    name: "CEMS",
    type: "College Event Management System",
    desc: "College Event Management System (CEMS), a web-based system designed to help schools manage college events in a faster, easier, and more organized way.",
    image: "/CEMSImaged.png",
    link: "https://urscems.vercel.app/",
    index: "02",
    category: "Web Apps",
    tags: ["Event Management", "Web System", "Vercel"],
    hostLabel: "urscems.vercel.app",
  },
  {
    name: "GARWORKZ",
    type: "Motorcycle Paint & Custom Finishes",
    desc: "A bold showcase website for GARWORKZ motorcycle paint and custom finishes, built to highlight custom paint services, portfolio work, process, and project quote inquiries.",
    image: "/garworkz.png",
    link: "https://garworkz.vercel.app/",
    index: "03",
    category: "Web Apps",
    tags: ["Custom Paint", "Responsive UI", "Vercel"],
    hostLabel: "garworkz.vercel.app",
  },
  {
    name: "2R2L",
    type: "Motorcycle Community Website",
    desc: "A motorcycle community website for 2R2L, bringing its story, riding spot, gallery, and contact details together in a bold, easy-to-navigate experience.",
    image: "/2r2l-homepage.png",
    link: "https://2r2l.vercel.app/",
    index: "04",
    category: "Web Apps",
    tags: ["Community", "Responsive UI", "Vercel"],
    hostLabel: "2r2l.vercel.app",
  },
  {
    name: "SNT SHM",
    type: "Live Structural Monitoring Dashboard",
    desc: "A live dashboard for observing structural vibration data and monitoring the structural health of the Science and Technology Building in real time.",
    image: "/snt-shm-live.png",
    link: "https://sntshm.vercel.app/",
    index: "05",
    category: "Systems",
    tags: ["Real-Time Dashboard", "Vibration Data", "Live"],
    hostLabel: "sntshm.vercel.app",
  },
  {
    name: "Mouse Checker",
    type: "Browser Input Utility",
    desc: "Test your mouse buttons, wheel, and movement in real time. A quiet little check for the hardware you use every day.",
    image: "/mouse-checker.png",
    link: "https://mouse-checker.vercel.app/",
    index: "06",
    category: "Utilities",
    tags: ["Browser Utility", "Input Diagnostics", "Real-Time"],
    hostLabel: "mouse-checker.vercel.app",
  },
  {
    name: "KLIMA",
    type: "Weather Forecast Web App",
    desc: "Weather, at a glance. A polished, responsive weather web application featuring AI daily weather briefings, time-of-day breakdowns, city search, geolocation support, and °C/°F switching.",
    image: "/klima.jpg",
    link: "https://klimaforecast.vercel.app/",
    index: "07",
    category: "Web Apps",
    tags: ["Weather App", "AI Briefing", "Vercel"],
    hostLabel: "klimaforecast.vercel.app",
  },
  {
    name: "CLF",
    type: "Campus Lost and found",
    desc: "A safe and reliable place for students to report found items, search for lost belongings, and reconnect with what matters most. Our platform helps the campus community work together to return lost items quickly, easily, and securely.",
    image: "/L&FImage.png",
    link: "https://github.com/Zestojomoc/LOST-AND-FOUND.git",
    index: "08",
    category: "Web Apps",
    tags: ["Campus Platform", "Full-Stack", "GitHub"],
    hostLabel: "github.com/Zestojomoc/LOST-AND-FOUND",
  },
];

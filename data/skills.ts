import { Skill, SkillCategory } from "@/types";

export const skillCategoryOrder: SkillCategory[] = [
  "language",
  "framework",
  "platform",
  "database",
  "library",
];

export const skillCategoryLabels: Record<SkillCategory, string> = {
  language: "Languages",
  framework: "Frameworks & Runtimes",
  platform: "Platforms",
  database: "Databases & ORM",
  library: "Libraries",
};

export const getSkillBySlug = (slug: string) =>
  skills.find((skill) => skill.slug === slug);

export const skills: Skill[] = [
  // Languages
  {
    slug: "typescript",
    name: "TypeScript",
    img: "/assets/icons/typescript.svg",
    category: "language",
    isMain: true,
  },
  {
    slug: "python",
    name: "Python",
    img: "/assets/icons/python.svg",
    category: "language",
    isMain: true,
  },
  {
    slug: "javascript",
    name: "JavaScript",
    img: "/assets/icons/javascript.svg",
    category: "language",
  },

  // Frameworks & Runtimes — things you build a whole app or product on
  {
    slug: "nodejs",
    name: "Node.js",
    img: "/assets/icons/nodejs.svg",
    category: "framework",
    isMain: true,
  },
  {
    slug: "react",
    name: "React",
    img: "/assets/icons/react.svg",
    category: "framework",
    isMain: true,
  },
  {
    slug: "nextjs",
    name: "Next.js",
    img: "/assets/icons/nextjs.svg",
    category: "framework",
    isMain: true,
  },
  {
    slug: "nestjs",
    name: "NestJS",
    img: "/assets/icons/nestjs.svg",
    category: "framework",
    isMain: true,
  },
  {
    slug: "expressjs",
    name: "Express.js",
    img: "/assets/icons/expressjs.png",
    category: "framework",
  },
  {
    slug: "flask",
    name: "Flask",
    img: "/assets/icons/flask.svg",
    category: "framework",
  },
  {
    slug: "wxt",
    name: "WXT",
    img: "/assets/icons/wxt.svg",
    category: "framework",
    isMain: true,
  },

  // Platforms — hosted / standalone products you build with
  {
    slug: "n8n",
    name: "n8n",
    img: "/assets/icons/n8n.svg",
    category: "platform",
    isMain: true,
  },
  {
    slug: "prismic",
    name: "Prismic",
    img: "/assets/icons/prismic.svg",
    category: "platform",
  },

  // Databases & ORM
  {
    slug: "postgresql",
    name: "PostgreSQL",
    img: "/assets/icons/postgresql.svg",
    category: "database",
    isMain: true,
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    img: "/assets/icons/mongodb.svg",
    category: "database",
    isMain: true,
  },
  {
    slug: "mysql",
    name: "MySQL",
    img: "/assets/icons/mysql.svg",
    category: "database",
  },
  {
    slug: "prisma",
    name: "Prisma",
    img: "/assets/icons/prisma.svg",
    category: "database",
  },

  // Libraries — pieces you add to an app
  {
    slug: "tailwind",
    name: "Tailwind CSS",
    img: "/assets/icons/tailwind.svg",
    category: "library",
    isMain: true,
  },
  {
    slug: "framer",
    name: "Framer Motion",
    img: "/assets/icons/framer.svg",
    category: "library",
  },
  {
    slug: "react-query",
    name: "React Query",
    img: "/assets/icons/react-query.svg",
    category: "library",
  },
  {
    slug: "redux",
    name: "Redux",
    img: "/assets/icons/redux.svg",
    category: "library",
  },
];

import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowDownUpIcon, ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiVite,
  SiNetlify,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiApachemaven,
  SiCplusplus,
  SiArduino,
  SiLinux,
  SiDebian,
  SiUbuntu,
  SiGnubash,
  SiExpo,
  SiGnome,
  SiXfce,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import css from "styled-jsx/css";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Visit Website
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  // +
  vite: {
    title: "Vite",
    bg: "black",
    fg: "white",
    icon: <SiVite />,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI"/>,
  },
  netlify: {
    title: "Netlify",
    bg: "black",
    fg: "white",
    icon: <SiNetlify/>,
  },
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5/>,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3/>,
  },
  bootstrap: {
    title: "Bootstrap",
    bg: "black",
    fg: "white",
    icon: <SiBootstrap/>,
  },
  maven: {
    title: "Maven",
    bg: "black",
    fg: "white",
    icon: <SiApachemaven/>,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/icons8-java.svg" alt="Java"/>,
  },
  cplusplus: {
    title: "C++",
    bg: "black",
    fg: "white",
    icon: <SiCplusplus/>,
  },
  arduino: {
    title: "Arduino",
    bg: "black",
    fg: "white",
    icon: <SiArduino/>,
  },
  linux: {
    title: "Linux",
    bg: "black",
    fg: "white",
    icon: <SiLinux />,
  },
  debian: {
    title: "Debian",
    bg: "black",
    fg: "white",
    icon: <SiDebian />,
  },
  ubuntu: {
    title: "Ubuntu",
    bg: "black",
    fg: "white",
    icon: <SiUbuntu />,
  },
  bash: {
    title: "Shell",
    bg: "black",
    fg: "white",
    icon: <SiGnubash />,
  },
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <SiExpo />,
  },
  gnome: {
    title: "GNOME",
    bg: "black",
    fg: "white",
    icon: <SiGnome />,
  },
  xfce: {
    title: "Xfce",
    bg: "black",
    fg: "white",
    icon: <SiXfce />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  { // 01. KernelX OS
    id: "kernelxos",
    category: "Operating Systems",
    title: "KernelX OS",
    src: "/assets/projects-screenshots/kernelx/desktop.png",
    screenshots: ["desktop.png", "command-palette.png", "hub-environments.png"],
    live: "https://github.com/farazpatwegar/KernalX",
    github: "https://github.com/farazpatwegar/KernalX",
    skills: {
      frontend: [PROJECT_SKILLS.xfce],
      backend: [PROJECT_SKILLS.debian, PROJECT_SKILLS.linux, PROJECT_SKILLS.bash],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            KernelX OS is a lightweight, developer-friendly Debian 13 desktop for ARM64 UEFI
            machines and Apple Silicon virtual machines. The image is built reproducibly from
            checked-in Debian Live Build configuration and keeps the base system small, with
            language toolchains and heavy developer apps strictly opt-in.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Developer-first desktop</TypographyH3>
          <p className="font-mono mb-2">
            A custom Xfce layout with its own GTK theme, a floating dock, a live status bar,
            a command palette (Super+Space) and KernelX Hub for system overview, projects,
            firewall, updates and Git/SSH setup.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/kernelx/desktop.png`,
              `${BASE_PATH}/kernelx/command-palette.png`,
              `${BASE_PATH}/kernelx/hub-environments.png`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">CLI tooling</TypographyH3>
          <p className="font-mono mb-2">
            The <code>kx</code> command scaffolds new projects from templates (Python, Node,
            web, C, Go, Rust, shell), and <code>kernelx-dev</code> installs or removes any of
            20 optional development environments after showing the proposed APT changes.
          </p>
        </div>
      );
    },
  },
  { // 02. Developer OS
    id: "developeros",
    category: "Operating Systems",
    title: "Developer OS (DEVELOPER_OS_024)",
    src: "/assets/projects-screenshots/logo-dark.webp",
    screenshots: ["/assets/projects-screenshots/logo-dark.webp"],
    live: "https://github.com/farazpatwegar/FZ-OS",
    github: "https://github.com/farazpatwegar/FZ-OS",
    skills: {
      frontend: [PROJECT_SKILLS.gnome],
      backend: [PROJECT_SKILLS.ubuntu, PROJECT_SKILLS.linux, PROJECT_SKILLS.bash],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A customized Ubuntu 24.04 LTS (GNOME, ARM64) distribution built with Cubic for
            software developers. It ships a ready-to-code environment for full-stack,
            mobile, Java, Python, PHP/Laravel, Node.js, C/C++ and Rust work, so a fresh
            install needs no manual setup. It also includes project-generation utilities
            and a consistent project directory layout.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  { // 03. DukaanSaathi
    id: "dukaansaathi",
    category: "Mobile App",
    title: "DukaanSaathi",
    src: "/assets/projects-screenshots/logo-dark.webp",
    screenshots: ["/assets/projects-screenshots/logo-dark.webp"],
    live: "https://github.com/farazpatwegar/testapp",
    github: "https://github.com/farazpatwegar/testapp",
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.expo, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.prisma, PROJECT_SKILLS.postgres, PROJECT_SKILLS.docker],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            DukaanSaathi is a shop-management app built with Expo and React Native, recreated
            from an earlier Flutter version. It is backed by a production-style Node.js API
            using Prisma and PostgreSQL, with Docker Compose, authentication, Swagger docs
            and data synchronization.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  { // 03. Portfolio project
    id: "portfolio",
    category: "Portfolio",
    title: "My Portfolio",
    src: "/assets/projects-screenshots/myportfolio/landing.png",
    screenshots: ["assets/projects-screenshots/myportfolio/landing.png"],
    live: "https://www.farazpatwegar.com/",
    github:"https://github.com/farazpatwegar/developerFolio",
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.shadcn,
        PROJECT_SKILLS.aceternity,
        PROJECT_SKILLS.framerMotion,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.spline,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Welcome to my digital playground, where creativity meets code in the
            dopest way possible.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Beautiful 3D Objects{" "}
          </TypographyH3>
          <p className="font-mono mb-2">
            Did you see that 3D keyboard modal? Yeah! I made that. That
            interactive keyboard is being rendered in 3D on a webpage 🤯, and
            pressing each keycap reveals a skill in a goofy way. It&apos;s like
            typing, but make it art.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/myportfolio/landing.png`,
              `${BASE_PATH}/portfolio/skills.png`,
            ]}
          />
          <TypographyH3 className="my-4 ">Space Theme</TypographyH3>
          <p className="font-mono mb-2">
            Dark background + floating particles = out-of-this-world cool.
          </p>
          <SlideShow images={[`${BASE_PATH}/myportfolio/navbar.png`]} />
          <TypographyH3 className="my-4 mt-8">Projects</TypographyH3>

          <p className="font-mono mb-2">
            My top personal and freelance projects — no filler, all killer.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/myportfolio/projects.png`,
              `${BASE_PATH}/myportfolio/project.png`,
            ]}
          />
          <p className="font-mono mb-2 mt-8 text-center">
            This site&apos;s not just a portfolio — it&apos;s a whole vibe.
          </p>
        </div>
      );
    },
  },
];
export default projects;

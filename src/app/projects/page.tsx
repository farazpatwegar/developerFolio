"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";

import "@splidejs/react-splide/css";

const PROJECTS = [
  {
    id: 1,
    name: "KernelX OS",
    description: `A lightweight, developer-friendly Debian 13 desktop for ARM64 UEFI machines and
            Apple Silicon VMs. Custom Xfce layout, command palette, KernelX Hub, the kx project
            scaffolder and 20 opt-in developer environments, built reproducibly with Debian Live Build.`,
    link: "https://github.com/farazpatwegar/KernalX",
    images: [
      "/assets/projects-screenshots/kernelx/desktop.png",
      "/assets/projects-screenshots/kernelx/command-palette.png",
      "/assets/projects-screenshots/kernelx/hub-environments.png",
    ],
  },
  {
    id: 2,
    name: "Developer OS",
    description: `A customized Ubuntu 24.04 LTS (GNOME, ARM64) distribution built with Cubic,
            preconfigured for full-stack, mobile, Java, Python, PHP/Laravel, Node.js, C/C++ and
            Rust development with project-generation utilities.`,
    link: "https://github.com/farazpatwegar/FZ-OS",
    images: ["/assets/projects-screenshots/logo-dark.webp"],
  },
  {
    id: 3,
    name: "DukaanSaathi",
    description: `A shop-management app built with Expo and React Native, backed by a Node.js API
            with Prisma, PostgreSQL, Docker Compose, authentication, Swagger docs and data sync.`,
    link: "https://github.com/farazpatwegar/testapp",
    images: ["/assets/projects-screenshots/logo-dark.webp"],
  },
  {
    id: 4,
    name: "Portfolio",
    description: `This site: an interactive 3D developer portfolio built with Next.js,
            TypeScript, Tailwind CSS, Framer Motion and Spline.`,
    link: "https://www.farazpatwegar.com/",
    images: [
      "/assets/projects-screenshots/myportfolio/landing.png",
      "/assets/projects-screenshots/myportfolio/navbar.png",
      "/assets/projects-screenshots/myportfolio/projects.png",
      "/assets/projects-screenshots/myportfolio/project.png",
    ],
  },
];
function Page() {
  return (
    <>
      <div className="container mx-auto md:px-[50px] xl:px-[150px] text-zinc-300 h-full">
        <h1 className="text-4xl mt-[100px] mb-[50px]">Projects</h1>
        <ul className="grid  md:grid-cols-2 lg:grid-cols-3 gap-10 place-content-around ">
          {PROJECTS.map((project) => (
            <li
              className="w-[300px] h-[400px] border-[.5px] rounded-md border-zinc-600"
              key={project.id}
              style={{ backdropFilter: "blur(2px)" }}
            >
              <div className="h-[200px]">
                <Splide
                  options={{
                    type: "loop",
                    interval: 3000,
                    autoplay: true,
                    speed: 2000,
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                  }}
                  aria-label="My Favorite Images"
                >
                  {project.images.map((image) => (
                    <SplideSlide key={image}>
                      <Image
                        src={image}
                        alt={`screenshot of "${project.name}`}
                        className="w-[300px] h-[200px] rounded-md bg-zinc-900 "
                        width={300}
                        height={400}
                        style={{ height: "200px" }}
                      />
                    </SplideSlide>
                  ))}
                </Splide>
              </div>
              <div className="p-4 text-zinc-300">
                <h2 className="text-xl">{project.name}</h2>
                <p className="mt-2 text-xs text-zinc-500">
                  {project.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Page;

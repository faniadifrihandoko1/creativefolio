"use client";

import ExperienceSection from "@/app/components/Fragements/Experience";
import Footer from "@/app/components/Fragements/Footer";
import iconTanstackLight from "@/images/icon/icon-tanstack-black.svg";
import iconTanstack from "@/images/icon/icon-tanstack.svg";
import profile from "@/images/profile.png";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { BiLogoPostgresql } from "react-icons/bi";
import { CgMail } from "react-icons/cg";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaReact,
  FaSpotify,
} from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiMui, SiRedux, SiTypescript } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { Tooltip } from "react-tooltip";

export const AboutView = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl px-6 lg:px-8 pt-28 pb-12 space-y-16 md:space-y-20">
      {/* Hero: 2 kolom (7 kiri + 5 kanan) di desktop */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-8 lg:space-y-10">
          <h1 className="font-newsreader text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
            I&apos;m&nbsp;
            <span className="text-teal-700 dark:text-teal-400">
              Fani Adi Frihandoko
            </span>
            , a Frontend Developer from Depok, Indonesia.
          </h1>

          <div>
            <h2 className="mb-3 font-newsreader text-xl font-bold lg:mb-5 lg:text-2xl">
              Who am I?
            </h2>
            <p className="font-normal lg:text-lg mb-4 leading-relaxed">
              I am a passionate and adaptable Frontend Developer, a graduate in
              Informatics Engineering from&nbsp;
              <a
                href="https://nurulfikri.ac.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
              >
                STT Terpadu Nurul Fikri
              </a>
              . With a strong foundation in web technologies, I am committed to
              continuous learning and skill development. I enjoy exploring new
              technologies and integrating innovative ideas into application
              development.
            </p>
            <p className="font-normal lg:text-lg leading-relaxed">
              Specializing in <b>React</b>, <b>Next.js</b>, <b>TypeScript</b>,{" "}
              <b>React Native</b>, and <b>TanStack Query</b>, I focus on
              building scalable, high-performance applications with clean
              architecture and intuitive user experiences.
            </p>
          </div>
        </div>

        <aside className="order-first lg:order-last lg:col-span-5 flex flex-col items-center lg:items-start gap-8 lg:pl-8">
          <div className="w-full max-w-xs lg:max-w-sm">
            <Image
              src={profile}
              alt="profile"
              className="aspect-square rotate-2 rounded-2xl transition duration-1000 scale-100 blur-0 grayscale-0 shadow-lg shadow-emerald-950 drop-shadow-2xl dark:shadow-teal-900 dark:drop-shadow-2xl dark:backdrop-contrast-200 dark:shadow-2xl object-cover backdrop-contrast-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-1 lg:gap-4 w-full max-w-xs lg:max-w-sm">
            <Link
              href="https://linkedin.com/in/faniadifrihandoko"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-teal-700 dark:hover:text-teal-400 transition-colors cursor-pointer"
            >
              <FaLinkedin size={22} />
              <span>LinkedIn</span>
            </Link>
            <a
              href="https://github.com/faniadifrihandoko1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-teal-700 dark:hover:text-teal-400 transition-colors cursor-pointer"
            >
              <FaGithub size={22} />
              <span>GitHub</span>
            </a>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
              <FaFacebook size={22} />
              <span>Facebook</span>
            </div>
            <a
              href="mailto:faniadifrihandoko1@gmail.com"
              className="flex items-center gap-3 hover:text-teal-700 dark:hover:text-teal-400 transition-colors cursor-pointer"
            >
              <CgMail size={24} />
              <span>Email</span>
            </a>
          </div>
        </aside>
      </section>

      {/* Full-width (12 kolom) */}
      <section className="space-y-16 md:space-y-20">
        <div>
          <h2 className="mb-6 font-newsreader text-xl font-bold lg:mb-8 lg:text-2xl">
            What am I using?
          </h2>
          <div className="inline-flex w-full flex-nowrap overflow-hidden py-8 [mask-image:_linear-gradient(to_right,transparent_0,_black_96px,_black_calc(100%-96px),transparent_100%)] md:[mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <Marquee gradient={false} pauseOnHover>
              <FaReact
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="React"
              />
              <TbBrandReactNative
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="React Native"
              />
              <SiTypescript
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="TypeScript"
              />
              <RiTailwindCssFill
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="TailwindCSS"
              />
              <RiNextjsFill
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="Next.js"
              />
              <SiRedux
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="Redux"
              />
              <BiLogoPostgresql
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="PostgreSQL"
              />
              <SiMui
                className="text-5xl hover:text-teal-600 cursor-pointer mx-7 transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="Material-UI"
              />
              <Image
                src={
                  mounted && resolvedTheme === "light"
                    ? iconTanstackLight
                    : iconTanstack
                }
                alt="Tanstack"
                width={50}
                className="mx-7 cursor-pointer transition-all duration-300 hover:scale-110 hover:-translate-y-1 drop-shadow-md"
                data-tooltip-id="tech-tooltip"
                data-tooltip-content="TanStack"
              />
            </Marquee>
            <Tooltip
              id="tech-tooltip"
              className="z-50 !bg-teal-700 !text-white !font-semibold !rounded-lg !px-4 !py-2 !text-sm dark:!bg-teal-600 shadow-xl"
              border="1px solid rgba(255, 255, 255, 0.1)"
              opacity={1}
            />
          </div>
        </div>

        <div id="experience" className="scroll-mt-28">
          <h2 className="mb-6 font-newsreader text-xl font-bold lg:mb-8 lg:text-2xl">
            Where have I worked?
          </h2>
          <ExperienceSection variant="about" />
        </div>

        <div className="rounded-lg transition-colors duration-500">
          <div className="mb-4 flex items-center gap-2">
            <FaSpotify />
            <h2 className="text-sm font-bold lg:text-lg">Spotify</h2>
          </div>
          <div
            className="flex flex-row justify-between justify-items-start gap-6 rounded-lg bg-gray-100 drop-shadow-md dark:bg-gray-800"
            style={{
              backgroundImage:
                "https://i.scdn.co/image/ab67616d0000b2736382f06498259682f91cf981",
            }}
          >
            <div className="flex h-full w-full flex-row items-center justify-between rounded-lg bg-teal-900 bg-opacity-60 px-4 py-4 md:px-6 md:py-6">
              <div>
                <h3 className="mb-1 line-clamp-1 pt-2 text-sm font-bold text-gray-200 lg:text-lg">
                  The Scientist
                </h3>
                <p className="mb-2 line-clamp-1 text-sm font-medium text-gray-300 lg:text-base">
                  Coldplay
                </p>
              </div>
              <div>
                <a
                  href="https://open.spotify.com/track/75JFxkI2RXiU7L9VXzMkle?si=9fc829262cee463b"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Last Played"
                    loading="lazy"
                    width={100}
                    height={100}
                    decoding="async"
                    data-nimg="1"
                    className="bg-transparent rounded-lg shadow-lg filter transition-all duration-300 hover:shadow-xl hover:brightness-75 hover:saturated-125 hover:drop-shadow-md"
                    src="/images/the-scientis.jpg"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

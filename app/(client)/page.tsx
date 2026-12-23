import { Metadata } from "next";
import Link from "next/link";
import ExperienceSection from "../components/Fragements/Experience";
import Footer from "../components/Fragements/Footer";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export const metadata: Metadata = {
  title: "Fani Dev",
  description:
    "Portofolio Fani Adi Frihandoko, seorang Frontend Developer dengan pengalaman dalam React, Next.js, TypeScript, dan pengembangan aplikasi web modern.",
  keywords: [
    "Frontend Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "UI/UX",
    "Portofolio",
    "Web Developer",
  ],
  openGraph: {
    title: "Fani Dev | Frontend Developer Portfolio",
    description:
      "Portofolio Fani Adi Frihandoko, seorang Frontend Developer dengan pengalaman dalam React, Next.js, TypeScript, dan pengembangan aplikasi web modern.",
    url: "https://fanidev.vercel.app/",
    siteName: "Fani Dev",
  },
};

const SKILLS = [
  "ReactJS",
  "React Native",
  "NextJS",
  "TypeScript",
  "TanStack Start",
  "ExpressJS",
  "TailwindCSS",
  "PostgreSQL",
];

export default function Home() {
  return (
    <div className="w-full pt-28 px-6 md:px-0">
      {/* Hero — full height di mobile, konten di tengah vertikal */}
      <section className="mx-auto max-w-3xl text-center mb-24 min-h-[calc(100svh-7rem)] flex flex-col justify-center lg:min-h-0">
        <p
          className="text-3xl md:text-4xl inline-block animate-wave"
          style={{ transformOrigin: "70% 70%" }}
        >
          👋
        </p>
        <h1 className="text-lg md:text-xl font-extrabold mt-3">
          Holla! I am Fani Adi Frihandoko,
        </h1>
        <p className="font-extrabold text-4xl md:text-5xl lg:text-6xl mt-2 tracking-tight">
          <span className="text-teal-700 dark:text-teal-400">[ </span>
          Frontend Developer
          <span className="text-teal-700 dark:text-teal-400"> ]</span>
        </p>
        <p className="text-base md:text-lg mt-5 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Building scalable, responsive, and high-performance web applications
          with modern technologies — turning complex ideas into clean, intuitive
          user experiences.
        </p>
        <div className="flex flex-wrap gap-3 mt-7 justify-center">
          <Link
            href="/projects"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-lg"
          >
            Lihat Projects
            <FaArrowRight className="text-sm" />
          </Link>
          <Link
            href="/blogs"
            className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Baca Blog
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-3xl mb-24 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Tech I Use</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full border border-gray-200 dark:border-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-3xl mb-24">
        <ExperienceSection variant="home" />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl mb-24">
        <div className="relative overflow-hidden text-center rounded-2xl border border-gray-300/80 dark:border-gray-700/80 px-6 py-14">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-teal-600/10 dark:bg-teal-400/10 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-600/10 dark:bg-teal-400/10 blur-3xl"
            aria-hidden
          />
          <div className="relative">
            <p className="text-teal-700 dark:text-teal-400 text-xs md:text-sm font-semibold uppercase tracking-widest mb-3">
              Let&apos;s connect
            </p>
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-indigo-950 dark:text-amber-50">
              Interested in working together?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
              I&apos;m open to freelance projects, collaborations, or just a
              friendly chat about technology. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="mailto:faniadifrihandoko1@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 rounded-lg font-semibold transition-colors"
              >
                <MdEmail size={20} />
                Send Email
              </a>
              <a
                href="https://github.com/faniadifrihandoko1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 text-indigo-950 dark:text-amber-50 rounded-lg font-medium hover:bg-gray-200/60 dark:hover:bg-gray-800/60 transition-colors"
              >
                <FaGithub size={20} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

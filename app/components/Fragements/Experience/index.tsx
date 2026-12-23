import Link from "next/link";
import { FaBriefcase } from "react-icons/fa";

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period?: string;
  location?: string;
  employmentType?: string;
  description: string;
  highlights?: string[];
  technologies?: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    company: "PT AG Indonesia",
    period: "Feb 2025 – Present",
    description:
      "Contributing to building modern web applications with a focus on performance, scalability, and user experience.",
    technologies: ["Next.js", "Material-UI", "TanStack Query", "Docker"],
  },
  {
    role: "Full-Stack Frontend Engineer",
    company: "Super-i — PT PLN (Persero)",
    employmentType: "Freelance",
    period: "Jun 2026 – Aug 2026",
    description:
      "Built and maintained 30+ feature modules for PT PLN (Persero)'s enterprise electrical grid management platform covering transmission (150 kV), distribution (20 kV), real-time GIS mapping, and HR operations.",
    highlights: [
      "Developed 30+ feature modules across 4 enterprise subsystems for PLN's transmission (150 kV) and distribution (20 kV) networks using Next.js 16, React 19, TypeScript, and TanStack Query.",
      "Implemented real-time map streaming via Server-Sent Events (SSE) with incremental bounds accumulation, optimizing complexity from O(n²) to O(n) for large-scale datasets.",
      "Built reusable component library including an interactive GIS map (React-Leaflet), spreadsheet editor (FortuneSheet), hierarchical tree multi-select combobox, and streaming file download manager with progress tracking.",
      "Architected Health Index monitoring dashboards with multi-chart drill-downs, FullCalendar-based inspection scheduling, and bulk Excel/PDF import-export workflows.",
      "Collaborated in a multi-developer team using GitHub Flow with PR-based reviews, contributing 35+ merged pull requests.",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "React-Leaflet",
      "SSE",
    ],
  },
  {
    role: "Frontend Developer",
    company: "PT Nizom Berkah Informasi",
    period: "Jul 2024 – Dec 2024",
    description:
      "Built and maintained multiple web products, including a Point of Sale (POS) application, focused on responsive UI, reliable API integration, and fast performance.",
    highlights: [
      "Developed multiple web projects and products, including a Point of Sale (POS) application, using Next.js, Tailwind CSS, and Material-UI.",
      "Collaborated closely with backend engineers to deliver smooth and reliable API integrations.",
      "Built responsive, cross-device layouts to ensure consistent user experience across screen sizes.",
      "Improved application performance and page load speed through clean, efficient frontend development practices.",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Material-UI"],
  },
];

interface ExperienceSectionProps {
  /** Compact mode untuk halaman Home, full mode untuk halaman About */
  variant?: "home" | "about";
  items?: ExperienceItem[];
}

export default function ExperienceSection({
  variant = "about",
  items = EXPERIENCES,
}: ExperienceSectionProps) {
  const isHome = variant === "home";

  return (
    <div className={isHome ? "text-left" : ""}>
      {isHome && (
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-indigo-950 dark:text-amber-50">
              Experience
            </h2>
            <p className="mt-1 text-sm md:text-base text-gray-600 dark:text-gray-400">
              Perjalanan karier dan pengalaman membangun produk digital.
            </p>
          </div>
          <Link
            href="/about#experience"
            className="shrink-0 text-sm font-semibold text-teal-700 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300 underline-offset-4 hover:underline transition-colors"
          >
            Lihat selengkapnya →
          </Link>
        </div>
      )}

      <ol className="relative space-y-6 border-l-2 border-teal-700/25 dark:border-teal-400/25 pl-6 md:pl-8">
        {items.map((exp, index) => (
          <li key={`${exp.company}-${exp.role}-${index}`} className="relative group">
            {/* Timeline dot */}
            <span
              className="absolute -left-[33px] md:-left-[41px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-teal-700 bg-bgBody dark:border-teal-400 dark:bg-slate-950 transition-transform duration-300 group-hover:scale-110"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-700 dark:bg-teal-400" />
            </span>

            {/* Card */}
            <div className="rounded-xl border border-gray-300/80 dark:border-gray-700/80 bg-white/60 dark:bg-slate-900/70 p-5 md:p-6 shadow-sm transition-all duration-300 hover:border-teal-600/50 dark:hover:border-teal-400/40 hover:shadow-md">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-base md:text-lg font-bold text-indigo-950 dark:text-amber-50 flex items-center gap-2">
                    <FaBriefcase className="text-sm text-teal-700 dark:text-teal-400 shrink-0" />
                    <span>{exp.role}</span>
                  </h3>
                  <p className="mt-0.5 text-sm md:text-base font-medium text-teal-700 dark:text-teal-400">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                    {exp.employmentType && (
                      <span className="text-gray-500 dark:text-gray-400 font-normal">
                        {" "}
                        · {exp.employmentType}
                      </span>
                    )}
                  </p>
                </div>

                {(exp.period || exp.location) && (
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300 sm:flex-col sm:items-end sm:gap-1">
                    {exp.period && (
                      <span className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-1">
                        {exp.period}
                      </span>
                    )}
                    {exp.location && (
                      <span className="text-gray-500 dark:text-gray-400">
                        {exp.location}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300">
                {exp.description}
              </p>

              {!isHome && exp.highlights && exp.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-gray-700 dark:text-gray-300">
                  {exp.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

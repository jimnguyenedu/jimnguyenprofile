import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  BadgeCheck,
  Palette,
  Mic2,
  Cpu,
  Languages,
  Rocket,
  MonitorSmartphone,
  Star,
  ImagePlus,
  FileText,
  Presentation,
  LibraryBig,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const accentGradient =
  "bg-gradient-to-r from-[#e61c4c] via-[#ff4d73] to-[#ff8aa3]";

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="max-w-3xl">
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e61c4c]/20 bg-white/65 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-slate-800 shadow-sm backdrop-blur">
      <span className={`h-2.5 w-2.5 rounded-full ${accentGradient}`} />
      <Sparkles className="h-3.5 w-3.5" />
      {eyebrow}
    </div>
    <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
    {subtitle ? (
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700 sm:text-base">{subtitle}</p>
    ) : null}
  </div>
);

const pill =
  "inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/60 px-4 py-2 text-sm text-slate-800 shadow-sm backdrop-blur transition hover:border-slate-900/20 hover:bg-white";

const stats = [
  { value: "10+", label: "Years in English education" },
  { value: "IELTS 8.0", label: "Proficiency milestone" },
  { value: "EdD", label: "Emerging technologies in education" },
  { value: "2 worlds", label: "Education + Creative Design" },
];

const strengths = [
  {
    icon: BookOpen,
    title: "IELTS & Academic English",
    desc: "Structured coaching for all four skills with a learner-centred approach.",
  },
  {
    icon: MonitorSmartphone,
    title: "Technology-Enhanced Learning",
    desc: "Digital learning experiences, modern tools, and adaptive classroom design.",
  },
  {
    icon: Palette,
    title: "Creative Direction",
    desc: "Branding, visual storytelling, and content systems for education products.",
  },
  {
    icon: Cpu,
    title: "Research & Innovation",
    desc: "Applied linguistics, assessment, and AI in education as active interests.",
  },
];

const experienceTimeline = [
  {
    year: "2024 – Present",
    role: "Lecturer",
    org: "Ho Chi Minh City College of Technology",
    detail: "Deliver English language teaching, assessment, and student mentoring.",
  },
  {
    year: "2019 – 2025",
    role: "IELTS Lecturer",
    org: "IELTS Fighter – IMAP Vietnam",
    detail: "Teach IELTS and collaborate in academic events.",
  },
  {
    year: "2022 – 2024",
    role: "Country Creative & Design Leader",
    org: "Synagie Vietnam",
    detail: "Led creative direction and branding strategy.",
  },
  {
    year: "2021 – 2022",
    role: "Creative Leader",
    org: "Giao Hang Nhanh",
    detail: "Managed creative teams and brand communication.",
  },
  {
    year: "2018 – Present",
    role: "Founder & Curriculum Director",
    org: "JN English",
    detail: "Lead curriculum innovation and teaching systems.",
  },
  {
    year: "2017 – 2019",
    role: "Graphic Design Leader",
    org: "Wall Street English Vietnam",
    detail: "Led design and event initiatives.",
  },
];

const educationTimeline = [
  {
    year: "2025 – 2027",
    role: "Doctor of Education",
    org: "Edgewood University",
    detail: "Emerging Technologies in Education.",
  },
  {
    year: "2023 – 2025",
    role: "MSc Applied Linguistics & TESOL",
    org: "American University of Science",
    detail: "GPA: 3.21/4.0",
  },
  {
    year: "2013 – 2017",
    role: "Bachelor of Design",
    org: "RMIT University",
    detail: "Multimedia Systems & Digital Media (GPA: 3.4/4.0)",
  },
];

const publications = [
  {
    title: "Designing Ethical Guidelines for Emotion-Sensitive AI in Classrooms",
    detail: "",
    type: "Journal Article",
  },
  {
    title: "Educating for Ethical Digital Citizenship in the AI Era",
    detail: "",
    type: "Journal Article",
  }
];

const workshops = [
  {
    title: "Game-Based Learning in ESL",
    detail: "Workshop topic for teachers, academic teams, or conference sessions.",
    label: "Speaking Session",
  },
  {
    title: "Making IELTS Lessons More Engaging",
    detail: "A practical workshop on learner engagement, classroom flow, and assessment strategy.",
    label: "Teacher Workshop",
  },
  {
    title: "Global Citizenship and Language Education",
    detail: "A speaker profile topic suitable for education summits and conferences.",
    label: "Conference Talk",
  },
];

const awards = [
  "International Excellence in Innovation Award in Education (2025)",
  "Educator of the Year – Global Top 80 (2025)",
  "Teacher of the Year (2024)",
  "Dedicated Teacher of the Year (2023)",
  "Inspirational Teacher of the Year (2022)",
  "IELTS high-score student recognition (2022)",
];

const skills = [
  "IELTS Training",
  "Curriculum Design",
  "Academic Writing",
  "Student Mentoring",
  "Team Management",
  "Collaborative Leadership",
  "Adobe Creative Suite",
  "Multimedia Design",
  "Brand Storytelling",
  "AI in Education",
];

const sectionScroll = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-[#cadb2b] text-slate-950 antialiased scroll-smooth selection:bg-slate-900 selection:text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-80 w-80 rounded-full bg-white/28 blur-3xl" />
        <div className="absolute right-[-10%] top-[15%] h-96 w-96 rounded-full bg-slate-950/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[25%] h-80 w-80 rounded-full bg-white/18 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.36),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.14),transparent_25%)]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-950/10 bg-[#cadb2b]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <button onClick={() => sectionScroll("top")} className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-950/10 bg-white/60 shadow-sm">
              <Sparkles className="h-5 w-5 text-slate-900" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">Jim Nguyen</p>
              <p className="text-xs text-slate-700">Education • Creativity • Innovation</p>
            </div>
          </button>

          <nav className="hidden items-center gap-2 lg:flex">
            {[
              ["About", "about"],
              ["Experience", "experience"],
              ["Education", "education"],
              ["Publications", "publications"],
              ["Speaking", "speaking"],
              ["Impact", "impact"],
              ["Contact", "contact"],
            ].map(([label, href]) => (
              <button key={href} onClick={() => sectionScroll(href)} className={pill}>
                {label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => window.open("https://www.facebook.com/jimnguyen.english/", "_blank")}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e61c4c] via-[#ff4d73] to-[#ff8aa3] px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            Let’s connect <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main id="top" className="relative mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-10">
        <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <motion.div initial="hidden" animate="show" variants={stagger} className="relative">
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e61c4c]/20 bg-white/60 px-4 py-2 text-sm text-slate-800 shadow-sm backdrop-blur"
            >
              <BadgeCheck className="h-4 w-4" />
              Portfolio website concept
            </motion.div>

            <motion.h1 variants={fadeUp} className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              English educator with a <span className="bg-gradient-to-r from-[#e61c4c] via-[#ff4d73] to-[#ff8aa3] bg-clip-text text-transparent">creative and research-driven</span> edge.
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-8 text-slate-800 sm:text-lg">
              Jim Nguyen is an IELTS specialist, curriculum innovator, lecturer, and creative leader who blends language education, academic leadership, and design thinking into one distinctive professional brand.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              {[
                ["Ho Chi Minh City, Vietnam", MapPin],
                ["IELTS Specialist", Mic2],
                ["Curriculum Director", BriefcaseBusiness],
                ["EdD Researcher", GraduationCap],
              ].map(([label, Icon]) => (
                <span key={label} className={pill}>
                  <Icon className="h-4 w-4 text-slate-900" />
                  {label}
                </span>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => sectionScroll("contact")}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e61c4c] via-[#ff4d73] to-[#ff8aa3] px-6 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:shadow-2xl hover:shadow-[#e61c4c]/30"
              >
                Contact me <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => sectionScroll("experience")}
                className="inline-flex items-center gap-2 rounded-full border border-slate-950/10 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-900 backdrop-blur transition hover:border-slate-950/20 hover:bg-white"
              >
                View experience <ChevronDown className="h-4 w-4" />
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="relative overflow-hidden rounded-3xl border border-[#e61c4c]/20 bg-white/60 p-5 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-[#e61c4c] before:via-[#ff4d73] before:to-[#ff8aa3] before:content-['']"
                >
                  <div className="text-3xl font-semibold tracking-tight text-slate-950">{s.value}</div>
                  <div className="mt-2 text-sm leading-6 text-slate-700">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-white/30 blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] border border-slate-950/10 bg-white/60 shadow-[0_30px_120px_rgba(0,0,0,0.16)] backdrop-blur-xl">
              <div className="border-b border-slate-950/10 px-5 py-4">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="ml-2">Featured profile area</span>
                </div>
              </div>

              <div className="grid gap-6 p-6 sm:p-8">
                <div className="rounded-[1.75rem] border border-dashed border-slate-950/20 bg-white/45 p-5">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-slate-950/10">
  <img
    src="/profile.jpg"
    alt="Jim Nguyen"
    className="w-full h-full object-cover"
  />
</div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-600">Profile focus</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-950">Teaching × Research × Creative Direction</h3>
                  </div>
                  <div className="rounded-2xl border border-slate-950/10 bg-white/60 p-3 shadow-sm">
                    <Rocket className="h-6 w-6 text-slate-900" />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Academic", "Applied Linguistics, TESOL, EdD"],
                    ["Creative", "Branding, design systems, media"],
                    ["Teaching", "IELTS, academic English, assessment"],
                    ["Leadership", "Curriculum, teams, learner experience"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-[#e61c4c]/20 bg-white/65 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{label}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-800">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="py-14 lg:py-20">
          <SectionTitle
            eyebrow="About"
            title="A multidisciplinary educator with a modern, international profile"
            subtitle="This layout is designed to feel premium, editorial, and highly credible — the kind of portfolio you can use for personal branding, speaking profiles, academic applications, or a polished website landing page."
          />

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.22 }} variants={stagger} className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="group rounded-3xl border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10 transition hover:-translate-y-1 hover:border-slate-950/20 hover:bg-white"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e61c4c]/20 bg-gradient-to-br from-white to-[#e61c4c]/10 shadow-sm transition group-hover:scale-105">
                    <Icon className="h-5 w-5 text-slate-900" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        <section id="experience" className="py-14 lg:py-20">
          <SectionTitle
            eyebrow="Experience"
            title="A career that connects education, design, and leadership"
            subtitle="This timeline gives the page that premium portfolio feel — clear, confident, and easy to skim."
          />

          <div className="mt-10 grid gap-4">
            {experienceTimeline.map((item, index) => (
              <motion.div
                key={`${item.year}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="grid gap-4 rounded-3xl border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10 md:grid-cols-[180px_1fr]"
              >
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.26em] text-slate-600">{item.year}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold text-slate-950">{item.role}</h3>
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <p className="text-sm text-slate-700">{item.org}</p>
                  </div>
                  <p className="max-w-3xl text-sm leading-7 text-slate-700">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="education" className="py-14 lg:py-20">
          <SectionTitle
            eyebrow="Education"
            title="Academic background and qualifications"
            subtitle="Clear academic progression supporting both teaching and research expertise."
          />

          <div className="mt-10 grid gap-4">
            {educationTimeline.map((item, index) => (
              <motion.div
                key={`${item.year}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="grid gap-4 rounded-3xl border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10 md:grid-cols-[180px_1fr]"
              >
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.26em] text-slate-600">{item.year}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-semibold text-slate-950">{item.role}</h3>
                  <p className="text-sm text-slate-700">{item.org}</p>
                  <p className="text-sm text-slate-700">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="publications" className="py-14 lg:py-20">
          <SectionTitle
            eyebrow="Publications / Research papers"
            title="Research output and academic writing"
            subtitle="Use this section to showcase accepted manuscripts, conference papers, journal articles, or dissertation-related writing."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {publications.map((item) => (
              <div key={item.title} className="rounded-3xl border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e61c4c]/20 bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-700">
                  <FileText className="h-3.5 w-3.5" />
                  {item.type}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="speaking" className="py-14 lg:py-20">
          <SectionTitle
            eyebrow="Speaking / Workshops"
            title="Conference talks, teacher workshops, and public speaking"
            subtitle="This section positions the profile for conference invitations, PD workshops, academic events, and speaker pages."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {workshops.map((item) => (
              <div key={item.title} className="rounded-3xl border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e61c4c]/20 bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-700">
                  <Presentation className="h-3.5 w-3.5" />
                  {item.label}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="impact" className="py-14 lg:py-20">
          <SectionTitle
            eyebrow="Impact"
            title="Awards, skills, and the credibility markers that strengthen the portfolio"
            subtitle="These details help the site feel complete and authoritative rather than just visually impressive."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="rounded-[2rem] border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <Award className="h-4 w-4 text-slate-900" />
                Selected recognitions
              </div>
              <div className="mt-5 grid gap-3">
                {awards.map((award) => (
                  <div key={award} className="flex items-start gap-3 rounded-2xl border border-[#e61c4c]/20 bg-white/50 p-4">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
                    <p className="text-sm leading-7 text-slate-800">{award}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#e61c4c]/20 bg-white/60 p-6 shadow-sm backdrop-blur ring-1 ring-inset ring-[#e61c4c]/10">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <Languages className="h-4 w-4 text-slate-900" />
                Skills & research interests
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-[#e61c4c]/20 bg-white/65 px-4 py-2 text-sm text-slate-800">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-slate-950/10 bg-white/50 p-6">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                  <GraduationCap className="h-4 w-4 text-slate-900" />
                  Education & research
                </div>
                <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                  <p>
                    <span className="font-medium text-slate-950">EdD:</span> Emerging Technologies in Education — Edgewood University
                  </p>
                  <p>
                    <span className="font-medium text-slate-950">MSc:</span> Applied Linguistics & TESOL — American University of Science
                  </p>
                  <p>
                    <span className="font-medium text-slate-950">BA:</span> Multimedia Systems & Digital Media — RMIT University
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-14 lg:py-20">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[#e61c4c]/20 bg-white/65 p-8 shadow-sm backdrop-blur-xl sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.55),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.30),transparent_34%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e61c4c]/20 bg-white/65 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-slate-700">
                  Contact
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Ready for a premium portfolio experience.</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700 sm:text-base">
                  This layout can be turned into a full site, a Google Sites embed, a Vercel deployment, or a one-page portfolio used for speaking, academic, and professional branding.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-[#e61c4c]/20 bg-white/60 p-6">
                <div className="space-y-4 text-sm text-slate-800">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-slate-900" />
                    <span>jimnguyen.edu@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-slate-900" />
                    <span>Ho Chi Minh City, Vietnam</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness className="h-4 w-4 text-slate-900" />
                    <span>JN English</span>
                  </div>
                </div>
                <a
                  href="mailto:jimnguyen.edu@gmail.com"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e61c4c] via-[#ff4d73] to-[#ff8aa3] px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.01] hover:shadow-lg hover:shadow-[#e61c4c]/30"
                >
                  Email me <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

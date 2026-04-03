const quickHighlights = [
  {
    value: '3.89 GPA',
    label: 'Major GPA: 4.0',
  },
  {
    value: 'Sandhills Global',
    label: 'Business Analyst Intern candidate profile with current internship experience',
  },
  {
    value: 'Java, Python, SQL',
    label: 'Core languages backed by coursework and applied project work',
  },
]

const project = {
  title: 'Sales Management System',
  stack: 'Java | MySQL',
  description:
    'Developed a backend sales management system designed to process transactions, calculate costs, and generate reports for products and services.',
  features: [
    'Transaction processing and management.',
    'Tax calculation and reporting.',
    'SQL-backed data storage.',
    'CSV and database data ingestion.',
  ],
  details: [
    'Built using Java with object-oriented design principles.',
    'Integrated MySQL for persistent data storage.',
    'Utilized HashMaps for efficient data processing.',
    'Implemented a custom sorted linked list for transaction handling.',
  ],
  challenges: [
    'Designed custom data structures to improve efficiency when handling transaction data.',
    'Improved system reliability through extensive testing using large datasets and SQL queries.',
  ],
}

const experiences = [
  {
    role: 'Business Analyst Intern',
    company: 'Sandhills Global',
    location: 'Lincoln, NE',
    dates: 'May 2025 - Present',
    bullets: [
      'Analyzed business and operational data to identify trends and support decision-making.',
      'Worked with datasets using SQL and internal tools to extract and interpret key metrics.',
      'Collaborated with cross-functional teams to improve reporting processes and system efficiency.',
      'Assisted in developing data-driven solutions to support business operations.',
    ],
  },
  {
    role: 'Ranch Hand',
    company: 'Vasa Ranch',
    location: 'Arthur, NE',
    dates: 'May 2019 - August 2024',
    bullets: [
      'Managed daily agricultural operations and completed time-sensitive tasks in a fast-paced environment.',
      'Diagnosed and solved operational challenges independently to improve workflow efficiency.',
      'Collaborated with team members to complete large-scale tasks under strict deadlines.',
      'Built strong time management and adaptability skills in dynamic working conditions.',
    ],
  },
]

const skillGroups = [
  {
    title: 'Languages',
    items: ['Java', 'Python', 'C', 'C#', 'SQL'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Unix/Linux'],
  },
  {
    title: 'Databases',
    items: ['MySQL'],
  },
  {
    title: 'Concepts',
    items: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'Systems Programming'],
  },
]

const coursework = [
  'Data Structures & Algorithms',
  'Design & Analysis of Algorithms',
  'Software Engineering',
  'Computer Systems Engineering',
  'System Resource Management',
  'UNIX Programming',
  'Internet Systems Programming',
  'Discrete Mathematics',
  'Linear Algebra',
  'Probability & Statistics',
]

const resumeHighlights = [
  'Computer Science student with strong academic performance and a 3.89 GPA.',
  'Experience in backend development and database systems.',
  'Internship experience analyzing and working with real-world data.',
  'Strong foundation in algorithms, systems, and software engineering.',
]

const learningItems = [
  'Advanced algorithms and optimization techniques.',
  'System-level programming and resource management.',
  'Backend development and database design.',
]

const siteDetails = [
  'This portfolio was built to showcase my projects, technical skills, and experience in software development.',
  'It highlights my focus on backend systems, data-driven applications, and efficient problem-solving.',
  'The site itself uses React, TypeScript, Tailwind CSS, and Vite for a fast, modern single-page experience.',
]

function SectionHeader({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl text-stone-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-stone-700">{body}</p>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.24),_transparent_28%),linear-gradient(180deg,_#fffaf2_0%,_#fffefb_45%,_#f3efe6_100%)] text-stone-900">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-5 sm:px-8 lg:px-10">
        <header className="sticky top-4 z-20">
          <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/70 bg-white/80 px-4 py-3 shadow-[0_18px_50px_rgba(120,53,15,0.08)] backdrop-blur">
            <a href="#home" className="font-serif text-lg tracking-wide text-stone-900">
              Lance Vasa
            </a>
            <nav className="hidden gap-5 text-sm text-stone-700 md:flex">
              <a href="#about" className="transition hover:text-amber-700">About</a>
              <a href="#projects" className="transition hover:text-amber-700">Projects</a>
              <a href="#experience" className="transition hover:text-amber-700">Experience</a>
              <a href="#skills" className="transition hover:text-amber-700">Skills</a>
              <a href="#resume" className="transition hover:text-amber-700">Resume</a>
              <a href="#contact" className="transition hover:text-amber-700">Contact</a>
            </nav>
          </div>
        </header>

        <main id="home" className="pt-8 sm:pt-12">
          <section className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-amber-700">
                Computer Science Student | Software Engineering Intern Candidate
              </p>
              <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight text-stone-950 sm:text-5xl lg:text-6xl">
                Lance Vasa builds efficient, data-driven software with a strong backend and systems mindset.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
                I&apos;m a Computer Science student at the University of Nebraska-Lincoln with a strong foundation in algorithms, systems, and backend development. I enjoy building efficient, data-driven applications and solving complex problems through structured, scalable solutions.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="rounded-full bg-stone-950 px-6 py-3 text-center text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-amber-700"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-stone-300 bg-white/85 px-6 py-3 text-center text-sm font-semibold text-stone-800 transition duration-300 hover:-translate-y-1 hover:border-amber-700 hover:text-amber-700"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-6 rounded-[2rem] bg-amber-200/40 blur-3xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_30px_90px_rgba(120,53,15,0.14)] backdrop-blur">
                <div className="grid gap-4">
                  {quickHighlights.map((item) => (
                    <div
                      key={item.value}
                      className="rounded-[1.75rem] border border-stone-200 bg-stone-50 p-5 transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                    >
                      <p className="font-serif text-2xl text-stone-950">{item.value}</p>
                      <p className="mt-2 text-sm leading-6 text-stone-600">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-[1.75rem] bg-stone-950 p-5 text-stone-100">
                  <p className="text-sm uppercase tracking-[0.22em] text-amber-300">Focus areas</p>
                  <p className="mt-3 text-base leading-7 text-stone-200">
                    Data Structures, Algorithms, Systems Programming, backend development, and the kind of clean application structure that scales from coursework into stronger real-world engineering work.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="mt-24 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <SectionHeader
              eyebrow="About Me"
              title="A technical foundation built on discipline, problem-solving, and practical responsibility"
              body="I&apos;m currently pursuing a Bachelor of Science in Computer Science at the University of Nebraska-Lincoln, where I&apos;ve developed a strong technical foundation in software engineering, algorithms, and systems programming."
            />
            <div className="grid gap-4">
              <article className="rounded-[1.75rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(120,53,15,0.08)] transition duration-300 hover:-translate-y-2">
                <h3 className="font-serif text-2xl text-stone-900">Background</h3>
                <p className="mt-3 text-base leading-7 text-stone-700">
                  I grew up working on a ranch, where I developed a strong work ethic, problem-solving ability, and adaptability in fast-paced and unpredictable environments. That experience shaped how I approach challenges today: methodically, efficiently, and with a focus on results.
                </p>
              </article>
              <article className="rounded-[1.75rem] border border-white/70 bg-stone-950 p-6 text-stone-100 shadow-[0_20px_60px_rgba(28,25,23,0.18)] transition duration-300 hover:-translate-y-2">
                <h3 className="font-serif text-2xl text-white">Interests</h3>
                <p className="mt-3 text-base leading-7 text-stone-300">
                  My academic experience has strengthened my interest in backend development and system-level programming. I enjoy working with data, designing efficient structures, and building applications that are both functional and scalable. I&apos;m particularly interested in opportunities that allow me to apply my knowledge of data structures, algorithms, and systems to real-world problems.
                </p>
              </article>
            </div>
          </section>

          <section id="projects" className="mt-24">
            <SectionHeader
              eyebrow="Projects"
              title="The strongest signal in the portfolio: what I built and how I solved it"
              body="This project section is written to show technical depth, implementation choices, and the problem-solving behind the code rather than just a name and screenshot."
            />
            <article className="mt-8 rounded-[2rem] border border-stone-200 bg-white/90 p-6 shadow-[0_18px_60px_rgba(120,53,15,0.08)] transition duration-300 hover:-translate-y-3 hover:border-amber-300 hover:shadow-[0_30px_90px_rgba(120,53,15,0.16)] md:p-8">
              <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">{project.stack}</p>
                  <h3 className="mt-3 font-serif text-3xl text-stone-900">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-stone-700">{project.description}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] bg-stone-50 p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Key features</p>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-stone-700">
                      {project.features.map((feature) => (
                        <p key={feature}>{feature}</p>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[1.5rem] bg-amber-50 p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Technical details</p>
                    <div className="mt-3 space-y-3 text-sm leading-6 text-stone-700">
                      {project.details.map((detail) => (
                        <p key={detail}>{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5 rounded-[1.5rem] border border-stone-200 bg-white p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Challenges and solutions</p>
                <div className="mt-3 space-y-3 text-base leading-7 text-stone-700">
                  {project.challenges.map((challenge) => (
                    <p key={challenge}>{challenge}</p>
                  ))}
                </div>
              </div>
            </article>
          </section>

          <section id="experience" className="mt-24">
            <SectionHeader
              eyebrow="Experience"
              title="Professional and hands-on work that makes the profile more memorable"
              body="This section mixes formal internship experience with ranch work because both say something important about how I operate: I can handle real responsibility, adapt quickly, and contribute in practical settings."
            />
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {experiences.map((item) => (
                <article
                  key={item.role}
                  className="rounded-[1.8rem] border border-stone-200 bg-white/90 p-6 shadow-[0_18px_60px_rgba(120,53,15,0.08)] transition duration-300 hover:-translate-y-3 hover:shadow-[0_30px_90px_rgba(120,53,15,0.16)]"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">{item.company}</p>
                  <h3 className="mt-3 font-serif text-3xl text-stone-900">{item.role}</h3>
                  <p className="mt-2 text-sm text-stone-500">{item.location} | {item.dates}</p>
                  <div className="mt-4 space-y-3 text-base leading-7 text-stone-700">
                    {item.bullets.map((bullet) => (
                      <p key={bullet}>{bullet}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="mt-24 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_60px_rgba(120,53,15,0.08)] backdrop-blur md:p-8">
              <SectionHeader
                eyebrow="Skills"
                title="Technical strengths organized by category"
                body="Instead of a generic keyword dump, these categories show the core technical areas I rely on most often in coursework and projects."
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <article
                    key={group.title}
                    className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-5 transition duration-300 hover:-translate-y-2 hover:shadow-md"
                  >
                    <h3 className="font-serif text-2xl text-stone-900">{group.title}</h3>
                    <p className="mt-3 text-base leading-7 text-stone-700">{group.items.join(', ')}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_60px_rgba(120,53,15,0.08)] backdrop-blur md:p-8">
              <SectionHeader
                eyebrow="Coursework"
                title="Academic depth behind the portfolio"
                body="These classes reinforce the backend, algorithms, and systems focus that shows up throughout my work."
              />
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {coursework.map((course) => (
                  <div
                    key={course}
                    className="rounded-[1.25rem] border border-stone-200 bg-stone-50 px-4 py-4 text-sm leading-6 text-stone-700 transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-md"
                  >
                    {course}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="resume" className="mt-24 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <SectionHeader
              eyebrow="Resume"
              title="Resume highlights plus current learning and site context"
              body="This section acts like a fast summary for recruiters while also showing the direction I am actively growing in."
            />
            <div className="grid gap-4">
              {resumeHighlights.map((item) => (
                <article
                  key={item}
                  className="rounded-[1.6rem] border border-stone-200 bg-white/90 p-5 shadow-[0_18px_60px_rgba(120,53,15,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(120,53,15,0.16)]"
                >
                  <p className="text-base leading-7 text-stone-700">{item}</p>
                </article>
              ))}
              <article className="rounded-[1.6rem] border border-amber-200 bg-amber-50 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">What I&apos;m currently learning</p>
                <div className="mt-3 space-y-3 text-sm leading-6 text-stone-700">
                  {learningItems.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </article>
              <article className="rounded-[1.6rem] border border-stone-200 bg-stone-50 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-500">About this site</p>
                <div className="mt-3 space-y-3 text-sm leading-6 text-stone-700">
                  {siteDetails.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </article>
            </div>
          </section>

          <section id="contact" className="mt-24 rounded-[2rem] bg-stone-950 px-6 py-10 text-stone-100 shadow-[0_30px_90px_rgba(28,25,23,0.28)] md:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">Contact</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl text-white sm:text-5xl">
              Built to answer three questions quickly: who I am, what I can build, and how to reach me.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-stone-300">
              I&apos;m based in Lincoln, Nebraska, and interested in opportunities where I can apply backend, systems, and data-focused skills to meaningful software problems.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <a
                href="mailto:lancevasa2@gmail.com"
                className="rounded-[1.5rem] border border-stone-800 bg-stone-900 p-5 transition duration-300 hover:-translate-y-2 hover:border-amber-300"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Email</p>
                <p className="mt-3 text-lg text-white break-all">lancevasa2@gmail.com</p>
              </a>
              <a
                href="https://www.linkedin.com/in/lance-vasa"
                target="_blank"
                rel="noreferrer"
                className="rounded-[1.5rem] border border-stone-800 bg-stone-900 p-5 transition duration-300 hover:-translate-y-2 hover:border-amber-300"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">LinkedIn</p>
                <p className="mt-3 text-lg text-white">lance-vasa</p>
              </a>
              <a
                href="https://github.com/lance-vasa"
                target="_blank"
                rel="noreferrer"
                className="rounded-[1.5rem] border border-stone-800 bg-stone-900 p-5 transition duration-300 hover:-translate-y-2 hover:border-amber-300"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">GitHub</p>
                <p className="mt-3 text-lg text-white">github.com/lance-vasa</p>
              </a>
              <div className="rounded-[1.5rem] border border-stone-800 bg-stone-900 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Location</p>
                <p className="mt-3 text-lg text-white">Lincoln, Nebraska</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App

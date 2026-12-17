const projects = [
  {
    number: "01",
    name: "Deluxe Nail Bar",
    category: "Small business website",
    description:
      "A website for a local nail salon, presenting its services and helping customers find information and booking options.",
    highlights: ["Business website", "Customer experience", "Website maintenance"],
    href: "https://deluxenailbar.ca/",
    action: "Visit Deluxe Nail Bar"
  },
  {
    number: "02",
    name: "Alberta Class 7 Driving Practice",
    category: "Android learning app",
    description:
      "A mobile app that helps learners study and practice for Alberta's Class 7 driving knowledge test.",
    highlights: ["Android app", "Alberta Class 7", "Driver education"],
    href: "https://play.google.com/store/apps/details?id=com.codewithnguyen.todoalbertadriving",
    action: "View on Google Play"
  },
  {
    number: "03",
    name: "IELTS Listening Dictation",
    category: "English practice",
    description:
      "A listening and dictation practice tool featuring Cambridge IELTS 19, 20, and 21 materials, designed to help learners build listening accuracy and confidence.",
    highlights: ["Listening practice", "Dictation", "English learning"],
    href: "https://ieltsgeneraldictation.vercel.app/",
    action: "Try IELTS practice"
  }
];

const supportCases = [
  {
    number: "TICKET-001",
    category: "Network connectivity",
    title: "Laptop connects to Wi-Fi but cannot browse",
    symptom:
      "A user is connected to Wi-Fi, but websites do not load. Other devices may or may not be affected.",
    checks: [
      "Confirm the affected user, device, location, and scope of impact.",
      "Check IP configuration with ipconfig and test reachability with ping.",
      "Use nslookup to check name resolution; compare with a known-working device."
    ],
    closeout:
      "Record the findings, confirm connectivity with the user, and escalate with test results if the issue persists."
  },
  {
    number: "TICKET-002",
    category: "Hardware & peripherals",
    title: "USB headset is not detected",
    symptom:
      "A user plugs in a headset, but it does not appear as an available audio device.",
    checks: [
      "Confirm whether the issue follows the headset, USB port, or computer.",
      "Reconnect the device, try another port, and check Windows sound-device settings.",
      "Check for visible device or driver warnings and note any changes."
    ],
    closeout:
      "Test microphone and playback with the user, document the working configuration, or escalate with the checks completed."
  },
  {
    number: "TICKET-003",
    category: "Windows troubleshooting",
    title: "Windows laptop feels unusually slow",
    symptom:
      "A user reports slow sign-in or applications taking longer than usual to open.",
    checks: [
      "Ask when the slowdown started and whether it affects specific applications.",
      "Check available storage, startup activity, and Task Manager resource usage.",
      "Compare behavior after a restart and note any error messages or recent changes."
    ],
    closeout:
      "Verify the affected task with the user, document observations, and escalate rather than making unapproved system changes."
  }
];

const Projects = () => (
  <>
    <section id="cases" className="scroll-mt-24 border-y border-slate-800/80 bg-slate-900/35">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">
            IT support portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Sample support <span className="text-slate-400">tickets.</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-400">
            Practice scenarios showing how I would gather details, test likely causes, verify outcomes, and write useful ticket notes. These are examples, not real customer tickets.
          </p>
          </div>
          <a
            href="https://github.com/hinntam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
          >
            View my GitHub portfolio <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {supportCases.map((supportCase) => (
            <article
              key={supportCase.number}
              className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/75 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-black/20"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold tracking-wide text-emerald-300">{supportCase.number}</span>
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">{supportCase.category}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{supportCase.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{supportCase.symptom}</p>
              <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Initial checks</h4>
              <ol className="mt-3 flex-1 space-y-3">
                {supportCase.checks.map((check, index) => (
                  <li key={check} className="flex gap-3 text-sm leading-6 text-slate-400">
                    <span className="font-mono text-emerald-400">{String(index + 1).padStart(2, "0")}</span>
                    <span>{check}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-slate-800 pt-4 text-sm leading-6 text-slate-300">
                <span className="font-semibold text-white">Resolution &amp; notes: </span>
                {supportCase.closeout}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-400">
              Personal projects
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Useful tools for <span className="text-slate-400">everyday learning and business.</span>
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-400">
              A few projects I have built and maintained, from a local business website to mobile and web learning apps.
            </p>
          </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/75 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-black/20"
            >
              <div className="relative flex min-h-44 items-end overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-6 sm:min-h-52">
                <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-emerald-400/10" />
                <div className="pointer-events-none absolute -right-1 -top-9 h-40 w-40 rounded-full border border-emerald-400/10" />
                <span className="absolute left-6 top-6 rounded-full border border-emerald-300/25 bg-slate-950/70 px-3 py-1 text-xs font-medium text-emerald-200">
                  {project.category}
                </span>
                <div className="relative">
                  <span className="font-mono text-sm text-emerald-300/70">{project.number}</span>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-white">{project.name}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <span key={highlight} className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-300">
                      {highlight}
                    </span>
                  ))}
                </div>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
                >
                  {project.action} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Projects;

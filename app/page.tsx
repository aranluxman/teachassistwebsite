import { Icon } from "@/components/Icon";
import { Phone } from "@/components/Phone";
import { PlayButton } from "@/components/PlayButton";
import { Reveal } from "@/components/Reveal";
import { ThemeStudio } from "@/components/ThemeStudio";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE } from "@/lib/site";

/* ---------- content ---------- */

const FEATURES = [
  {
    id: "dashboard",
    no: "01",
    icon: "chart",
    kicker: "Dashboard",
    title: (
      <>
        Every mark, <em>at a glance.</em>
      </>
    ),
    body: "Open the app and your overall average is right there, with your level and a chart of how it has moved. Tap any course to see every evaluation, sorted and tagged.",
    points: [
      "Knowledge, Thinking, Communication and Application on every task",
      "Grade progression chart for each course",
      "Hide your marks with one tap when friends are looking",
    ],
    shots: [
      { shot: "home", alt: "Home screen showing a 90.0% overall average, Level 4, and a list of courses" },
      { shot: "course", alt: "Mathematics course page showing 91.2%, the midterm mark and each evaluation" },
    ],
  },
  {
    id: "ai",
    no: "02",
    icon: "sparkle",
    kicker: "AI study coach",
    title: (
      <>
        An AI that <em>reads your marks.</em>
      </>
    ),
    body: "Switch on “Share my marks” and the assistant looks through your courses and recent assessments. It tells you what is going well, what is pulling your average down, and builds you a plan to fix it.",
    points: [
      "Spots your strongest and weakest courses",
      "Study plans, quizzes and essay help",
      "Guides you to the answer instead of just handing it over",
    ],
    shots: [{ shot: "ai", alt: "Ask AI screen with suggested questions like quiz me on French passé composé" }],
  },
  {
    id: "calendar",
    no: "03",
    icon: "calendar",
    kicker: "Calendar",
    title: (
      <>
        No test <em>sneaks up on you.</em>
      </>
    ),
    body: "Add tests, quizzes, assignments and projects to a colour-coded calendar. The app reminds you before each one, so “wait, that's tomorrow?” stops happening.",
    points: [
      "Reminders 1 week, 3 days or 1 day before",
      "Link every event to a course",
      "Month view, week view and an upcoming list",
    ],
    shots: [{ shot: "calendar", alt: "December calendar with colour-coded dots for a test, a quiz and an assignment" }],
  },
  {
    id: "notes",
    no: "04",
    icon: "note",
    kicker: "Notes",
    title: (
      <>
        A notebook <em>for every class.</em>
      </>
    ),
    body: "Each of your courses gets its own notebook. Write with headings, highlights, lists and tables. Everything saves as you type, and you can export a note to PDF before the test.",
    points: [
      "Auto-sorted by course, plus favourites",
      "Search across all your notes",
      "Print or export to PDF",
    ],
    shots: [{ shot: "noteedit", alt: "A note titled Photosynthesis review with a bulleted study list" }],
  },
  {
    id: "dreams",
    no: "05",
    icon: "target",
    kicker: "Dreams and goals",
    title: (
      <>
        Turn a dream <em>into a plan.</em>
      </>
    ),
    body: "Tell the app where you are headed: a dream average, a career, a school. Set a target mark for each course and it shows you what you need on the next evaluation to get there.",
    points: [
      "Target marks for every course",
      "“What you need next” calculator",
      "GPA estimate on the Ontario 4.33 scale",
    ],
    shots: [
      { shot: "dreams", alt: "Dreams screen asking for a dream career, school and dream average" },
      { shot: "guidance", alt: "Guidance hub with school tools and a GPA of 4.17 out of 4.33" },
    ],
  },
] as const;

const EXTRAS = [
  { icon: "bell", title: "Mark alerts", text: "Get a heads-up the moment a new mark is posted." },
  { icon: "calc", title: "Exam calculator", text: "See exactly what you need on the final." },
  { icon: "heart", title: "Volunteer hours", text: "Track your 40 hours toward graduation." },
  { icon: "clock", title: "Class schedule", text: "Your periods, rooms and bell times." },
  { icon: "map", title: "Your school", text: "Website, boundary map and teacher finder." },
  { icon: "eye", title: "Hide grades", text: "Blur your marks in one tap, anywhere." },
];

type Cell = true | false | string;
const COMPARE: { label: string; us: Cell; ta: Cell; other: Cell }[] = [
  { label: "Marks with K / T / C / A breakdown", us: true, ta: true, other: true },
  { label: "Designed for your phone", us: true, ta: "Basic", other: true },
  { label: "Light and dark mode", us: true, ta: false, other: true },
  { label: "Colour themes", us: "15", ta: false, other: "Some" },
  { label: "AI study coach that reads your marks", us: true, ta: false, other: false },
  { label: "Test calendar with reminders", us: true, ta: false, other: false },
  { label: "Notes for every class", us: true, ta: false, other: false },
  { label: "Goals and “what you need next”", us: true, ta: false, other: false },
  { label: "GPA estimate", us: true, ta: false, other: false },
  { label: "Volunteer hour tracker", us: true, ta: false, other: false },
  { label: "Free", us: true, ta: true, other: true },
];

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. TeachAssist Dashboard is free to download and free to use.",
  },
  {
    q: "Is this the official TeachAssist app?",
    a: "No. It is a student-made app built by Intelligent Automations. It is not made by, or affiliated with, YRDSB or TeachAssist. Your official marks are always on TeachAssist.",
  },
  {
    q: "Is my password safe?",
    a: "Your password is never stored on our servers. Your student number and an encrypted copy of your password stay on your own device, so you stay signed in. You can sign out and erase it at any time.",
  },
  {
    q: "What does the AI see?",
    a: "Nothing, unless you turn on “Share my marks”. Then it receives your course codes, marks and up to 15 recent assessments per course. The switch turns itself off every time you open the page. The assistant is powered by Google Gemini, so keep personal details out of your messages and check important answers with a teacher.",
  },
  {
    q: "Is there an iPhone version?",
    a: "Not yet, the app is Android only for now. On an iPhone, open the web app in Safari and tap Share, then Add to Home Screen. It works just like an app.",
  },
  {
    q: "Who can use it?",
    a: "Students at York Region District School Board (YRDSB) schools that use TeachAssist. You sign in with your normal TeachAssist student number and password.",
  },
  {
    q: "Can I try it before I sign in?",
    a: "Yes. The web demo is filled with sample marks, so you can click around every screen without an account.",
  },
  {
    q: "How do I delete my data?",
    a: "Go to Settings, then Account & Data, and delete it. That removes your backups of dreams, goals, notes, calendar events and last-known marks.",
  },
];

/* ---------- small pieces ---------- */

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="TeachAssist Dashboard, back to top">
      <img src="/brand/logo-176.webp" alt="" width={34} height={34} />
      <span>
        TeachAssist <b>Dashboard</b>
      </span>
    </a>
  );
}

function CellMark({ v, strong = false }: { v: Cell; strong?: boolean }) {
  if (v === true)
    return (
      <span className={`mark yes ${strong ? "strong" : ""}`}>
        <Icon name="check" size={16} />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (v === false)
    return (
      <span className="mark no">
        <Icon name="minus" size={16} />
        <span className="sr-only">No</span>
      </span>
    );
  return <span className={`mark text ${strong ? "strong" : ""}`}>{v}</span>;
}

/** Example answer card for the AI feature, built from the demo marks. */
function AiCard() {
  return (
    <div className="ai-card" aria-label="Example of an AI answer about the demo marks">
      <div className="ai-head">
        <span className="ai-badge">
          <Icon name="sparkle" size={14} /> Ask AI
        </span>
        <span className="ai-tag">Example · demo marks</span>
      </div>
      <p className="ai-q">How are my marks looking?</p>
      <div className="ai-a">
        <p>
          You are at <b>90.0%</b>, a solid Level 4. Your strongest courses are{" "}
          <b>Healthy Active Living (95.8%)</b> and <b>Science (93.4%)</b>.
        </p>
        <p>
          <b>Core French (84.6%)</b> is pulling your average down the most. Raise it to 88% and your
          overall average climbs to about <b>90.5%</b>.
        </p>
        <p className="ai-next">Want a 5-day French study plan before your quiz on Monday?</p>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Reveal />

      <header className="nav-wrap">
        <nav className="nav" aria-label="Main">
          <Logo />
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#themes">Themes</a></li>
            <li><a href="#compare">Compare</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
          <div className="nav-end">
            <ThemeToggle />
            <a className="btn btn-sm btn-primary" href={SITE.playStore} target="_blank" rel="noopener">
              Download
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="aurora" aria-hidden="true">
            <span className="a1" />
            <span className="a2" />
            <span className="a3" />
          </div>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <a className="pill" href={SITE.playStore} target="_blank" rel="noopener">
                <span className="pill-dot" /> Now on Google Play for Android
                <Icon name="arrow" size={15} />
              </a>
              <h1>
                TeachAssist,
                <em>the way it should feel.</em>
              </h1>
              <p className="lede">
                A free app for YRDSB students that turns your TeachAssist marks into a clean, simple
                dashboard. Then it helps you raise them, with an AI study coach, a test calendar, class
                notes and 15 themes.
              </p>
              <div className="cta-row">
                <PlayButton size="lg" />
                <a className="btn btn-ghost btn-lg" href={SITE.webApp} target="_blank" rel="noopener">
                  <Icon name="play" size={16} /> Try the web demo
                </a>
              </div>
              <ul className="trust">
                <li><Icon name="check" size={16} /> Free</li>
                <li><Icon name="lock" size={16} /> Password never stored on our servers</li>
                <li><Icon name="heart" size={16} /> Student-made, for YRDSB students</li>
              </ul>
            </div>

            <div className="hero-visual" aria-label="Screenshots of the app">
              <Phone shot="course" alt="Mathematics course page at 91.2%" className="hp hp-left" eager />
              <Phone shot="home" alt="Home screen with a 90.0% overall average" className="hp hp-center" eager />
              <Phone shot="calendar" alt="Calendar with upcoming tests" className="hp hp-right" eager />
              <div className="float-chip chip-a" aria-hidden="true">
                <span className="chip-icon"><Icon name="bell" size={16} /></span>
                <span>
                  <b>New mark posted</b>
                  <small>Desmos Project · 95%</small>
                </span>
              </div>
              <div className="float-chip chip-b" aria-hidden="true">
                <span className="chip-icon"><Icon name="calendar" size={16} /></span>
                <span>
                  <b>Science test</b>
                  <small>in 3 days</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* STRIP */}
        <section className="strip" aria-label="What is inside">
          <div className="wrap strip-inner">
            {["Marks", "AI coach", "Calendar", "Notes", "Dreams", "GPA", "15 themes", "Dark mode"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="features" id="features" aria-labelledby="features-title">
          <div className="wrap">
            <header className="section-head reveal">
              <p className="eyebrow">What you get</p>
              <h2 id="features-title">
                Everything TeachAssist shows you. <em>And everything it doesn&rsquo;t.</em>
              </h2>
              <p className="section-lede">
                The official site gives you a table of numbers. This gives you a coach, a planner and a
                notebook, all built around your real marks.
              </p>
            </header>

            {FEATURES.map((f, i) => (
              <article key={f.id} id={f.id} className={`feature ${i % 2 ? "flip" : ""}`}>
                <div className="feature-copy reveal">
                  <p className="eyebrow">
                    <span className="eb-icon"><Icon name={f.icon} size={16} /></span>
                    {f.no} · {f.kicker}
                  </p>
                  <h3>{f.title}</h3>
                  <p className="feature-body">{f.body}</p>
                  <ul className="points">
                    {f.points.map((p) => (
                      <li key={p}>
                        <span className="tick"><Icon name="check" size={14} /></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`feature-visual reveal shots-${f.shots.length} fv-${f.id}`}>
                  <div className="panel-glow" aria-hidden="true" />
                  {f.shots.map((s, j) => (
                    <Phone key={s.shot} shot={s.shot} alt={s.alt} className={`fp fp-${j}`} />
                  ))}
                  {f.id === "ai" && <AiCard />}
                </div>
              </article>
            ))}

            <div className="extras reveal" aria-label="More features">
              <h3 className="extras-title">
                And a lot more, <em>in the same app.</em>
              </h3>
              <ul className="extras-grid">
                {EXTRAS.map((x) => (
                  <li key={x.title} className="extra">
                    <span className="extra-icon"><Icon name={x.icon} size={20} /></span>
                    <b>{x.title}</b>
                    <span>{x.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* THEMES */}
        <section className="themes" id="themes" aria-labelledby="themes-title">
          <div className="wrap themes-grid">
            <div className="themes-copy reveal">
              <p className="eyebrow">
                <span className="eb-icon"><Icon name="palette" size={16} /></span>Themes
              </p>
              <h2 id="themes-title">
                Make it <em>yours.</em>
              </h2>
              <p className="section-lede">
                15 colour themes, each in light and dark, with frosted glass surfaces. Pick one below and
                see it on the phone.
              </p>
            </div>
            <div className="reveal">
              <ThemeStudio />
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="compare" id="compare" aria-labelledby="compare-title">
          <div className="wrap">
            <header className="section-head reveal">
              <p className="eyebrow">Compare</p>
              <h2 id="compare-title">
                Same marks. <em>Much more app.</em>
              </h2>
            </header>
            <div className="table-card reveal">
              <table>
                <caption className="sr-only">Feature comparison</caption>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="col-us">
                      <img src="/brand/logo-176.webp" alt="" width={28} height={28} />
                      <span className="long">TeachAssist Dashboard</span>
                      <span className="short">Ours</span>
                    </th>
                    <th scope="col"><span className="long">Official TeachAssist</span><span className="short">Official TA</span></th>
                    <th scope="col"><span className="long">Other TA apps</span><span className="short">Other apps</span></th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      <td className="col-us"><CellMark v={r.us} strong /></td>
                      <td><CellMark v={r.ta} /></td>
                      <td><CellMark v={r.other} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PRIVACY */}
        <section className="privacy" aria-labelledby="privacy-title">
          <div className="wrap">
          <div className="privacy-card reveal">
            <span className="privacy-icon"><Icon name="lock" size={26} /></span>
            <div>
              <h2 id="privacy-title">
                Your password <em>stays with you.</em>
              </h2>
              <p>
                It is never stored on our servers. Your student number and an encrypted copy of your
                password live on your own phone so you stay signed in, and the AI only sees your marks
                if you switch it on. Delete everything any time in Settings.
              </p>
            </div>
            <a className="btn btn-ghost" href={SITE.privacy} target="_blank" rel="noopener">
              Read the privacy policy <Icon name="arrow" size={16} />
            </a>
          </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq" aria-labelledby="faq-title">
          <div className="wrap faq-grid">
            <header className="section-head left reveal">
              <p className="eyebrow">FAQ</p>
              <h2 id="faq-title">
                Questions, <em>answered.</em>
              </h2>
              <p className="section-lede">
                Something else? Email{" "}
                <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </p>
            </header>
            <div className="faq-list reveal">
              {FAQ.map((f) => (
                <details key={f.q} className="qa">
                  <summary>
                    {f.q}
                    <span className="qa-icon" aria-hidden="true"><Icon name="plus" size={18} /></span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final" aria-labelledby="final-title">
          <div className="wrap">
            <div className="final-card reveal">
              <div className="final-aurora" aria-hidden="true" />
              <img className="final-icon" src="/brand/icon-192.png" alt="" width={96} height={96} />
              <h2 id="final-title">
                Your marks, <em>finally clear.</em>
              </h2>
              <p>Free on Google Play. Sign in with your TeachAssist account and you&rsquo;re in.</p>
              <div className="cta-row center">
                <PlayButton size="lg" />
              </div>
              <p className="final-alt">
                <Icon name="phone" size={16} /> On an iPhone or a laptop?{" "}
                <a href={SITE.webApp} target="_blank" rel="noopener">
                  Use the web app <Icon name="arrow" size={14} />
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Logo />
            <p>
              Built by{" "}
              <a href={SITE.company} target="_blank" rel="noopener">Intelligent Automations</a>.
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <a href={SITE.playStore} target="_blank" rel="noopener">Google Play</a>
            <a href={SITE.webApp} target="_blank" rel="noopener">Web app</a>
            <a href={SITE.privacy} target="_blank" rel="noopener">Privacy</a>
            <a href={SITE.terms} target="_blank" rel="noopener">Terms</a>
            <a href={`mailto:${SITE.email}`}>Contact</a>
          </nav>
        </div>
        <p className="wrap disclaimer">
          A student-made app. Not affiliated with YRDSB or TeachAssist. Google Play and the Google Play
          logo are trademarks of Google LLC. © 2026 Intelligent Automations.
        </p>
      </footer>
    </>
  );
}

const projects = [
  {
    number: "01",
    name: "My Multilingual Family",
    type: "Flagship · Family learning resource",
    url: "https://www.mymultilingualfamily.com",
    summary:
      "A multilingual, family-friendly guide that makes language development easier to understand and gives families practical ways to support growth at home.",
    impact:
      "Shared widely online and already finding real uses with teachers, parents, and students themselves—making it the clearest example of my work traveling beyond one classroom.",
    cta: "Visit the flagship resource",
    featured: true,
  },
  {
    number: "02",
    name: "Read LinguaFlow",
    type: "Reading platform · In development",
    url: "https://www.readlinguaflow.com",
    summary:
      "An evolving multilingual learning platform that connects purposeful reading, vocabulary development, and teacher-designed language support.",
    impact:
      "Extends my classroom work into a more personalized digital reading experience while I continue refining the product before release.",
    cta: "View the project in development",
    upcoming: true,
  },
  {
    number: "03",
    name: "Scaffold",
    type: "Release candidate · Coming soon",
    url: "https://lenguajelabs-design.github.io/scaffold/",
    summary:
      "An AI-assisted planning workspace that helps teachers turn rough ideas into clearer lesson plans with objectives, scaffolds, and multilingual learner supports.",
    impact:
      "My next planned release: a practical bridge between multilingual pedagogy and the daily work of designing teachable, well-supported lessons.",
    cta: "Preview the upcoming release",
    upcoming: true,
  },
];

const practice = [
  {
    title: "Language is participation",
    text: "Good scaffolding does not water down thinking. It opens the door to participation.",
  },
  {
    title: "Home language is an asset",
    text: "Learners are building language, identity, confidence, and academic access at the same time.",
  },
  {
    title: "Technology serves judgment",
    text: "AI should reduce teacher friction—not replace teacher expertise, relationships, or care.",
  },
];

const assetPath = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#work">Skip to selected work</a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Federico Orozco, home">
          FO<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#pedagogy">Pedagogy</a>
          <a href="#credentials">Experience</a>
          <a href="#journey">Journey</a>
        </nav>
        <a className="contact-link" href="mailto:forozc1@gmail.com">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="kicker">EAL educator · Multilingual learning designer</p>
          <h1 id="hero-title">
            Make language
            <span>visible.</span>
          </h1>
          <p className="hero-intro">
            I design practical systems that help multilingual learners grow,
            families understand the journey, and teachers turn language support
            into everyday practice.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              Explore the work <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#journey">15+ years in international schools</a>
            <a className="text-link flow-link" href="https://www.mymultilingualfamily.com" target="_blank" rel="noreferrer">Visit My Multilingual Family ↗</a>
          </div>
        </div>

        <div className="language-map" aria-label="A map connecting students, families, teachers, and school systems">
          <div className="map-orbit" aria-hidden="true" />
          <div className="map-line line-a" aria-hidden="true" />
          <div className="map-line line-b" aria-hidden="true" />
          <div className="map-line line-c" aria-hidden="true" />
          <div className="map-center">
            <span>Language</span>
            <strong>access</strong>
          </div>
          <a className="map-node node-students" href="#practice">
            <span>01</span> Students
          </a>
          <a className="map-node node-families" href="#work">
            <span>02</span> Families
          </a>
          <a className="map-node node-teachers" href="#work">
            <span>03</span> Teachers
          </a>
          <a className="map-node node-systems" href="#journey">
            <span>04</span> Systems
          </a>
          <p className="map-note">One learner. A connected ecosystem.</p>
        </div>

        <div className="hero-foot">
          <p>Korea → China → international school communities</p>
          <p>PYP · WIDA · Genre-based pedagogy</p>
        </div>
      </section>

      <section className="manifesto" aria-label="Teaching philosophy statement">
        <p className="section-index">01 / Point of view</p>
        <blockquote>
          “Multilingual learners are not behind. They are doing the complex work
          of building <em>language, identity, confidence,</em> and academic access
          at the same time.”
        </blockquote>
      </section>

      <section className="research-section" id="research" aria-labelledby="research-title">
        <div className="research-copy">
          <p className="section-index">02 / Research into practice</p>
          <h2 id="research-title">From scores to shared understanding.</h2>
          <p className="research-lead">
            My 2026 MLRC Action Research Capstone investigated how teacher-designed
            WIDA support tools could strengthen shared understanding among EAL
            teachers, classroom teachers, school leaders, and families.
          </p>
          <blockquote>
            The research revealed a deeper problem of practice: language data was
            being used, but its meaning was not always clear to the people supporting
            multilingual learners.
          </blockquote>
          <div className="research-actions">
            <a className="button button-dark" href={assetPath("/resources/mlrc-capstone-federico-orozco.pdf")} target="_blank" rel="noreferrer">
              Read the capstone <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="https://www.mymultilingualfamily.com" target="_blank" rel="noreferrer">Explore the project it inspired ↗</a>
          </div>
        </div>
        <div className="research-evidence">
          <div className="evidence-image">
            <img src={assetPath("/mlrc-capstone-findings.png")} alt="Capstone discussion slide showing how the guide bridges data to understanding, EAL expertise to classroom practice, and school language to family access" width="1200" height="675" />
            <span>MLRC Action Research Capstone · May 2026</span>
          </div>
          <div className="evidence-stats">
            <div><strong>6/6</strong><p>early respondents rated the guide “very useful.”</p></div>
            <div><strong>2/2</strong><p>early family respondents said they understood WIDA levels “much better.”</p></div>
          </div>
          <p className="evidence-note">Early feedback, not a long-term impact evaluation. The capstone identifies further family feedback and continued study as next steps.</p>
        </div>
        <div className="research-path" aria-label="Project evolution">
          <span>Problem of practice</span><i aria-hidden="true">→</i>
          <span>Action research</span><i aria-hidden="true">→</i>
          <span>Family guide prototype</span><i aria-hidden="true">→</i>
          <strong>Wider public release</strong>
        </div>
      </section>

      <section className="cycle-section" id="pedagogy" aria-labelledby="cycle-title">
        <div className="cycle-intro">
          <p className="section-index">03 / Genre-based pedagogy</p>
          <h2 id="cycle-title">Language develops through a visible cycle.</h2>
          <p>
            My planning draws on the Teaching and Learning Cycle: building shared
            knowledge, making the language of a genre visible, composing together,
            and gradually releasing learners toward confident independence.
          </p>
        </div>
        <ol className="cycle" aria-label="Teaching and Learning Cycle">
          <li>
            <span>01</span>
            <div><strong>Build context</strong><p>Develop field knowledge, vocabulary, purpose, and audience.</p></div>
          </li>
          <li>
            <span>02</span>
            <div><strong>Model & deconstruct</strong><p>Notice how mentor texts organize meaning and use language.</p></div>
          </li>
          <li>
            <span>03</span>
            <div><strong>Construct together</strong><p>Rehearse choices and co-compose with explicit teacher guidance.</p></div>
          </li>
          <li>
            <span>04</span>
            <div><strong>Compose independently</strong><p>Transfer learning into purposeful, increasingly confident work.</p></div>
          </li>
        </ol>
        <div className="cycle-connection">
          <p>From pedagogy to practice</p>
          <h3>This cycle shapes the classroom routines, resources, and teacher tools I build.</h3>
          <a href="#work">See the systems in practice <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p className="section-index">04 / Selected systems</p>
          <h2 id="work-title">Built from the classroom outward.</h2>
          <p>
            Each project begins with a recurring point of friction—and turns it
            into something more visible, usable, and sustainable.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project ${project.featured ? "project-featured" : ""} ${project.upcoming ? "project-upcoming" : ""}`} key={project.name}>
              <div className="project-meta">
                <span>{project.number}</span>
                <p>{project.type}</p>
              </div>
              <div className="project-body">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="project-impact">
                <span>Why it matters</span>
                <p>{project.impact}</p>
                <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                  {project.cta ?? "View live project"} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="practice-section" id="practice" aria-labelledby="practice-title">
        <div className="portrait-wrap">
          <img src={assetPath("/federico-orozco.jpg")} alt="Federico Orozco" width="800" height="800" />
          <p>Educator first.<br />Systems thinker always.</p>
        </div>
        <div className="practice-copy">
          <p className="section-index">05 / Classroom practice</p>
          <h2 id="practice-title">Human judgment is the system.</h2>
          <p className="practice-lead">
            My work sits at the intersection of EAL instruction, teacher
            collaboration, family communication, and responsible AI integration.
          </p>
          <div className="beliefs">
            {practice.map((belief, index) => (
              <div className="belief" key={belief.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{belief.title}</h3>
                  <p>{belief.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="credentials-section" id="credentials" aria-labelledby="credentials-title">
        <div className="credentials-heading">
          <div>
            <p className="section-index">06 / Experience & credentials</p>
            <h2 id="credentials-title">Classroom depth.<br /><em>Systems perspective.</em></h2>
          </div>
          <div>
            <p>More than 15 years across international education, teacher development, language instruction, and multilingual learner support in China and South Korea.</p>
            <a className="button button-dark" href={assetPath("/resources/federico-orozco-resume.pdf")} target="_blank" rel="noreferrer">Download résumé <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="resume-grid">
          <div className="experience-column">
            <p className="resume-label">Selected experience</p>
            <article className="role current-role">
              <div className="institution-mark mark-ssis"><span>SSIS</span><small>Suzhou</small></div>
              <div className="role-copy">
                <div className="role-top"><p>2022 - Present</p><span>China</span></div>
                <h3>EAL Specialist Teacher</h3>
                <h4>Suzhou Singapore International School</h4>
                <p>Supports Grades 4 and 5 multilingual learners; collaborates with classroom teachers; integrates language objectives; uses WIDA assessment to inform instruction; and strengthens family communication and school-wide EAL systems.</p>
              </div>
            </article>
            <article className="role">
              <div className="institution-logo">
                <img src={assetPath("/logos/kyungbok-elementary-logo.png")} alt="Kyungbok Elementary School logo" width="241" height="61" />
              </div>
              <div className="role-copy">
                <div className="role-top"><p>2019 - 2022</p><span>South Korea</span></div>
                <h3>5th Grade English Teacher</h3>
                <h4>Kyungbok Elementary</h4>
                <p>Designed communicative, task-based English instruction across reading, writing, speaking, and listening while building learners’ confidence as capable English users.</p>
              </div>
            </article>
            <article className="role">
              <div className="institution-logo">
                <img src={assetPath("/logos/seoul-metropolitan-office-of-education-logo.png")} alt="Seoul Metropolitan Office of Education logo" width="1280" height="287" />
              </div>
              <div className="role-copy">
                <div className="role-top"><p>2011 - 2019</p><span>South Korea</span></div>
                <h3>Head Teacher Trainer</h3>
                <h4>Seoul Metropolitan Office of Education</h4>
                <p>Designed research-based TEFL professional learning, coached teachers, built two-week training curricula, and mentored new trainer recruits.</p>
              </div>
            </article>
            <details className="early-career">
              <summary>Earlier professional experience <span>2006 - 2009</span></summary>
              <div><strong>Editorial Research Manager</strong><p>Schofield Media · Chicago · 2008 - 2009</p></div>
              <div><strong>International Data Analyst: Spanish and Italian</strong><p>Accuity · Skokie · 2006 - 2007</p></div>
            </details>
          </div>

          <div className="education-column">
            <p className="resume-label">Education & professional learning</p>
            <div className="education-list">
              <article className="education-item">
                <div className="credential-logo">
                  <img src={assetPath("/logos/nsu-primary-horizontal-blue.png")} alt="Nova Southeastern University logo" width="566" height="80" />
                </div>
                <div><p>2012 - 2014</p><h3>Master of Arts in TEFL</h3><span>Nova Southeastern University</span></div>
              </article>
              <article className="education-item">
                <div className="credential-logo">
                  <img src={assetPath("/logos/uic-circle-mark.png")} alt="University of Illinois Chicago logo" width="600" height="365" />
                </div>
                <div><p>2000 - 2005</p><h3>Bachelor’s Degree, Italian Studies</h3><span>University of Illinois Chicago</span></div>
              </article>
              <article className="education-item">
                <div className="credential-logo credential-logo-square">
                  <img src={assetPath("/logos/harvard-gse-icon-512.png")} alt="Harvard Graduate School of Education logo" width="512" height="512" />
                </div>
                <div><p>2025</p><h3>Universal Design for Learning: Apply</h3><span>Harvard Graduate School of Education</span></div>
              </article>
              <article className="education-item">
                <div className="credential-logo credential-logo-square">
                  <img src={assetPath("/logos/harvard-gse-icon-512.png")} alt="Harvard Graduate School of Education logo" width="512" height="512" />
                </div>
                <div><p>2024</p><h3>Universal Design for Learning: Explore</h3><span>Harvard Graduate School of Education</span></div>
              </article>
              <article className="education-item">
                <div className="credential-logo credential-logo-square">
                  <img src={assetPath("/logos/harvard-gse-icon-512.png")} alt="Harvard Graduate School of Education logo" width="512" height="512" />
                </div>
                <div><p>2022</p><h3>Differentiated Instruction Made Practical</h3><span>Harvard Graduate School of Education</span></div>
              </article>
            </div>

            <div className="qualification-block">
              <p className="resume-label">Qualifications</p>
              <div className="qualification-list">
                <span>CELTA</span><span>Washington, DC ESOL Teaching License</span><span>Child Protection for International Schools</span><span>Children’s Mental Wellbeing for International Schools</span>
              </div>
            </div>
            <div className="languages-block">
              <p className="resume-label">Languages</p>
              <p><strong>English + Spanish</strong> Native or bilingual · Chinese, Italian + Korean Elementary</p>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section" id="journey" aria-labelledby="journey-title">
        <div className="section-heading journey-heading">
          <p className="section-index">07 / Ongoing practice</p>
          <h2 id="journey-title">A teacher who keeps building.</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <p>15+ years</p>
            <h3>International EAL classrooms</h3>
            <span>Korea and China · Upper elementary · PYP</span>
          </div>
          <div className="timeline-item">
            <p>Professional learning</p>
            <h3>From standards to practice</h3>
            <span>WIDA Writing Workshop · WIDA Virtual Institute · Harvard GSE UDL and differentiation · MLRC symposium</span>
          </div>
          <div className="timeline-item">
            <p>Now</p>
            <h3>School-wide multilingual systems</h3>
            <span>Teacher tools · Family communication · Responsible AI · Educational technology leadership</span>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-copy">
          <p className="section-index">Have a shared problem to solve?</p>
          <h2>Let’s make the path clearer.</h2>
          <a className="button button-light" href="mailto:forozc1@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/federico-orozco-687b5431/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/LenguajeLabs-design" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.mymultilingualfamily.com" target="_blank" rel="noreferrer">My Multilingual Family ↗</a>
          <a href="https://www.readlinguaflow.com" target="_blank" rel="noreferrer">Read LinguaFlow ↗</a>
          <a href="https://lenguajelabs-design.github.io/scaffold/" target="_blank" rel="noreferrer">Scaffold preview ↗</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Federico Orozco</p>
      </footer>
    </main>
  );
}

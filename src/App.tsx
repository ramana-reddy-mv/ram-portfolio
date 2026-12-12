import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import { experience } from './config/experience'
import { profile } from './config/profile'
import { projects } from './config/projects'
import { skills } from './config/skills'

const navigation = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
] as const
const industryDomains = [
  ...new Set(experience.flatMap((item) => item.industry ? [item.industry] : [])),
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    document.title = `${profile.fullName} — ${profile.title}`
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (description) description.content = profile.summary
  }, [])

  return (
    <div className="min-h-screen bg-[#090b10] text-[#e8eaf0] selection:bg-lime-300 selection:text-black">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <nav className="nav-shell page-wrap" aria-label="Main navigation">
          <a href="#home" className="wordmark" onClick={closeMenu}>
            {profile.firstName}<span>.</span>
          </a>
          <div className="desktop-nav">
            {navigation.map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </div>
          <a className="nav-contact" href="#contact">
            LET’S TALK <ArrowUpRight size={14} />
          </a>
          <button
            className="mobile-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="mobile-menu">
            {navigation.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>{label}</a>
            ))}
          </div>
        )}
      </header>

      <main id="home">
        <section className="hero page-wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> {profile.location.toUpperCase()}
            </div>
            <h1>Building reliable<br /><span>backend systems.</span></h1>
            <p className="hero-lede">
              I’m {profile.fullName}, a {profile.title} focused on {profile.focus}.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="button-quiet" href="#about">
                About me <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-meta">
              <span>{profile.experience.toUpperCase()}</span><i />
              <span>{profile.expertiseLine.toUpperCase()}</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Backend engineering illustration">
            <div className="visual-top">
              <span>ENGINEERING / 001</span>
              <span className="live-label">● DISTRIBUTED SYSTEMS</span>
            </div>
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="core">
              <span className="core-mark">&lt;/&gt;</span>
              <span>BUILD<br />WITH INTENT</span>
            </div>
            <div className="float-card card-api">
              <span className="mini-icon"><ArrowUpRight size={15} /></span>
              <div><b>API DESIGN</b><small>Reliable contracts</small></div>
            </div>
            <div className="float-card card-data">
              <span className="mini-icon"><Github size={15} /></span>
              <div><b>MICROSERVICES</b><small>Service-to-service</small></div>
            </div>
            <div className="float-card card-cloud">
              <span className="mini-icon"><Download size={15} /></span>
              <div><b>CLOUD NATIVE</b><small>AWS · Kubernetes</small></div>
            </div>
            <div className="visual-bottom">
              <span>{profile.title.toUpperCase()}</span>
              <span>{profile.location.toUpperCase()}</span>
            </div>
          </div>
          <a href="#about" className="scroll-cue">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section id="about" className="section page-wrap">
          <div className="section-kicker">01 / PROFILE</div>
          <div className="about-grid">
            <h2>Engineering is more than writing code. <em>It’s making systems work when things get complicated.</em></h2>
            <div className="about-text">
              <p>{profile.summary}</p>
              <p>
                Experience across {industryDomains.join(', ')}, with additional
                work on test automation for distributed IoT systems.
              </p>
              <a href="#experience" className="text-link">
                Explore my experience <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="stats-row">
            <div><strong>{profile.experience.split(' ')[0]}</strong><small>PROFESSIONAL EXPERIENCE</small></div>
            <div><strong>{experience.length}</strong><small>CAREER ROLES</small></div>
            <div><strong>{projects.length}</strong><small>FEATURED PROJECT</small></div>
            <div><strong>{industryDomains.length}</strong><small>INDUSTRY DOMAINS</small></div>
          </div>
        </section>

        <section id="experience" className="section section-border">
          <div className="page-wrap">
            <div className="section-kicker">02 / CAREER</div>
            <div className="section-heading">
              <h2>Experience<span>.</span></h2>
              <p>Backend engineering, enterprise systems, cloud operations, and test automation.</p>
            </div>
            <div className="timeline">
              {experience.map((item, index) => (
                <article className="timeline-item" key={`${item.company}-${item.period}`}>
                  <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
                  <div className="timeline-main">
                    <div className="timeline-period">{item.period}</div>
                    <h3>{item.role}</h3>
                    <div className="timeline-company">
                      {item.company} <span>· {item.context}</span>
                    </div>
                    <div className="experience-domain">{item.industry ?? item.context}</div>
                    <ul className="detail-list">
                      {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                  <div className="timeline-mark">↗</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section page-wrap">
          <div className="section-kicker">03 / FEATURED CASE STUDY</div>
          <div className="section-heading">
            <h2>TruCare<span>.</span></h2>
            <p>A detailed look at healthcare claims services, service communication, and payment reliability.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <article className="project-card" key={project.name}>
                  <div className="project-card-top">
                    <span>FEATURED CASE STUDY · {project.domain.toUpperCase()}</span>
                    <Icon size={22} strokeWidth={1.4} />
                  </div>
                  <div className="project-heading">
                    <div>
                      <div className="project-type">{project.domain}</div>
                      <h3>{project.name}</h3>
                    </div>
                    <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="project-link">
                      View repository <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <div className="project-problem">
                    <h4>Problem</h4>
                    <p>{project.problem}</p>
                  </div>
                  <figure className="architecture">
                    <figcaption>Platform architecture · service communication and persistence</figcaption>
                    <div className="architecture-flow">
                      <div className="architecture-node gateway-node">
                        <span className="architecture-label">ENTRY POINT</span>
                        <strong>API Gateway</strong>
                        <small>Spring Cloud Gateway</small>
                      </div>
                      <div className="architecture-connector" aria-hidden="true"><span>routes</span><b>→</b></div>
                      <div className="architecture-node services-node">
                        <span className="architecture-label">APPLICATION SERVICES</span>
                        <div className="service-list">
                          {['Auth', 'Claims', 'Members', 'Providers', 'Documents', 'Care', 'Notifications', 'Settlements', 'Payments'].map((service) => (
                            <span key={service}>{service}</span>
                          ))}
                        </div>
                        <small className="service-communication">Inter-service validation · Spring Cloud OpenFeign</small>
                      </div>
                      <div className="architecture-connector" aria-hidden="true"><span>data &amp; documents</span><b>→</b></div>
                      <div className="architecture-node data-node">
                        <span className="architecture-label">PERSISTENCE</span>
                        <strong>PostgreSQL</strong>
                        <strong>AWS S3</strong>
                        <small>Database · object storage</small>
                      </div>
                    </div>
                    <p className="architecture-note">
                      Technologies and service boundaries shown are from the project description; the diagram does not imply a distributed transaction protocol or per-service database ownership.
                    </p>
                  </figure>
                  <div className="project-detail-grid">
                    <section className="project-group">
                      <h4>Engineering solutions</h4>
                      {project.solutions.map((item) => <p key={item}>{item}</p>)}
                    </section>
                    <section className="project-group">
                      <h4>Reliability &amp; transaction handling</h4>
                      {project.reliability.map((item) => <p key={item}>{item}</p>)}
                    </section>
                  </div>
                  <div className="tag-row">
                    {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="skills" className="section section-border">
          <div className="page-wrap">
            <div className="section-kicker">04 / TECHNICAL SKILLS</div>
            <div className="section-heading">
              <h2>Tools of the trade<span>.</span></h2>
              <p>Languages, frameworks, architecture, infrastructure, and engineering tools.</p>
            </div>
            <div className="skills-grid">
              {skills.map(({ icon: Icon, title, items }) => (
                <article className="skill-card" key={title}>
                  <div className="skill-icon"><Icon size={19} /></div>
                  <h3>{title}</h3>
                  <div className="skill-list">
                    {items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section page-wrap">
          <div className="section-kicker">05 / EDUCATION</div>
          <div className="section-heading">
            <h2>Education<span>.</span></h2>
          </div>
          <article className="education-card">
            <div className="timeline-period">{profile.education.dates}</div>
            <h3>{profile.education.degree}</h3>
            <p>{profile.education.institution}</p>
          </article>
        </section>

        <section id="contact" className="contact-section page-wrap">
          <div className="contact-panel">
            <div className="section-kicker">06 / CONTACT</div>
            <h2>Have a good problem<br />to <em>solve?</em></h2>
            <p>Reach out by email or explore my work on GitHub.</p>
            <div className="contact-links">
              <a className="button-primary" href={`mailto:${profile.email}`}>
                Email me <ArrowUpRight size={16} />
              </a>
              <a className="button-quiet" href={profile.resumeUrl} download>
                Download resume <Download size={15} />
              </a>
            </div>
            <div className="contact-decoration">LET’S BUILD<br />SOMETHING<br /><span>USEFUL.</span></div>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
          </div>
        </section>
      </main>

      <footer className="footer page-wrap">
        <a href="#home" className="wordmark">{profile.firstName}<span>.</span></a>
        <span>{profile.title.toUpperCase()}</span>
        <div className="socials">
          <a href={profile.githubUrl} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a>
        </div>
        <span>© {new Date().getFullYear()} {profile.fullName.toUpperCase()}</span>
      </footer>
    </div>
  )
}

export default App

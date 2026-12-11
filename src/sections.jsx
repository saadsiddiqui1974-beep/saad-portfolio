import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Globe2,
  Mail,
  Instagram,
  MousePointer2,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { projects, services, skills } from './data.js'

const easeOut = [0.22, 1, 0.36, 1]

function reveal(reduceMotion, delay = 0) {
  return {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: reduceMotion ? 0.01 : 0.66, delay: reduceMotion ? 0 : delay, ease: easeOut },
  }
}

function SectionHeading({ index, eyebrow, title, description, reduceMotion, headingId, invert = false }) {
  return (
    <motion.div className={`section-heading${invert ? ' section-heading--invert' : ''}`} {...reveal(reduceMotion)}>
      <div className="section-heading__meta">
        <span className="eyebrow"><span className="eyebrow-mark">{index}</span>{eyebrow}</span>
        <span className="section-heading__rule" aria-hidden="true" />
      </div>
      <div className="section-heading__body">
        <h2 id={headingId}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </motion.div>
  )
}

function PrimaryLink({ href, children, secondary = false, reduceMotion }) {
  const moveMagnet = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.055
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.08
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  const resetMagnet = (event) => { event.currentTarget.style.transform = '' }

  return (
    <a
      className={`button${secondary ? ' button--secondary' : ' button--primary'}`}
      href={href}
      onPointerMove={moveMagnet}
      onPointerLeave={resetMagnet}
    >
      <span>{children}</span><ArrowUpRight size={16} strokeWidth={1.8} />
    </a>
  )
}

function HeroVisual({ reduceMotion, visualStyle }) {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateY = useSpring(pointerX, { stiffness: 90, damping: 18, mass: 0.7 })
  const rotateX = useSpring(pointerY, { stiffness: 90, damping: 18, mass: 0.7 })
  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 8)
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -7)
  }
  const resetPointer = () => { pointerX.set(0); pointerY.set(0) }
  const orbitTransition = {
    duration: 34,
    ease: 'linear',
    repeat: Infinity,
    repeatType: 'loop',
  }

  return (
    <motion.div className="hero-visual" style={visualStyle} onPointerMove={handlePointerMove} onPointerLeave={resetPointer} role="img" aria-label="Abstract motion graphic with a developer console">
      <div className="hero-visual__halo" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
      <motion.div
        className="orbit orbit--outer"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={orbitTransition}
      >
        <span className="orbit__node orbit__node--one" />
        <span className="orbit__node orbit__node--two" />
        <span className="orbit__dash" />
      </motion.div>
      <motion.div
        className="orbit orbit--inner"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ ...orbitTransition, duration: 47 }}
      >
        <span className="orbit__spark"><Asterisk size={20} /></span>
      </motion.div>

      <motion.div
        className="hero-core"
        style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.9, delay: reduceMotion ? 0 : 0.2, ease: easeOut }}
      >
        <div className="hero-core__topbar">
          <span className="hero-core__lights" aria-hidden="true"><i /><i /><i /></span>
          <span className="hero-core__filename">digital-experience.jsx</span>
          <Terminal size={14} aria-hidden="true" />
        </div>
        <div className="hero-core__code" aria-label="Code-inspired illustration">
          <p><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">experience</span> <span className="code-faint">=</span> <span className="code-purple">create</span><span className="code-faint">({`{`}</span></p>
          <p><span className="code-muted">02</span> &nbsp;<span className="code-blue">clarity</span><span className="code-faint">:</span> <span className="code-green">'always'</span><span className="code-faint">,</span></p>
          <p><span className="code-muted">03</span> &nbsp;<span className="code-blue">details</span><span className="code-faint">:</span> <span className="code-purple">'considered'</span><span className="code-faint">,</span></p>
          <p><span className="code-muted">04</span> &nbsp;<span className="code-blue">delight</span><span className="code-faint">:</span> <span className="code-green">true</span></p>
          <p><span className="code-muted">05</span> <span className="code-faint">{`}`})`}</span></p>
          <div className="code-caret" aria-hidden="true" />
        </div>
        <div className="hero-core__footer">
          <span><span className="online-dot" /> BUILDING FOR THE WEB</span>
          <span>EST. ALWAYS LEARNING</span>
        </div>
      </motion.div>

      <div className="hero-note hero-note--top"><span className="hero-note__line" />THOUGHTFUL BY DESIGN</div>
      <div className="hero-note hero-note--bottom"><Sparkles size={14} strokeWidth={1.6} /> MADE WITH INTENTION</div>
      <div className="hero-coordinate" aria-hidden="true">S / 01<span>•</span> D</div>
    </motion.div>
  )
}

export function HeroSection({ reduceMotion }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 86])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const visualOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 0.82, 0.12])
  const visualStyle = reduceMotion ? undefined : { y: visualY, scale: visualScale, opacity: visualOpacity }
  return (
    <section ref={heroRef} id="home" className="hero section-anchor" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div
            className="eyebrow hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.5, delay: reduceMotion ? 0 : 0.08 }}
          >
            <span className="status-pip" />WEB DEVELOPER · DIGITAL CRAFT
          </motion.div>
          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.7, delay: reduceMotion ? 0 : 0.14, ease: easeOut }}
          >
            <span className="hero-title__line hero-title__line--lead">A WEBSITE</span>
            <span className="hero-title__line hero-title__line--italic">should do</span>
            <span className="hero-title__line hero-title__line--final">MORE<span className="hero-title__period">.</span></span>
          </motion.h1>
          <motion.div
            className="hero-specialties"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.55, delay: reduceMotion ? 0 : 0.22, ease: easeOut }}
          >
            <span className="hero-specialties__step">WEB DEVELOPMENT</span>
          </motion.div>
          <motion.div
            className="hero-intro"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.65, delay: reduceMotion ? 0 : 0.28, ease: easeOut }}
          >
            <p>I build responsive websites that look sharp, load fast, and make it easy for people to take the next step.</p>
            <div className="hero-actions">
              <PrimaryLink href="#projects" reduceMotion={reduceMotion}>Explore my work</PrimaryLink>
              <PrimaryLink href="#contact" secondary reduceMotion={reduceMotion}>Let’s talk</PrimaryLink>
            </div>
          </motion.div>

        </div>
        <HeroVisual reduceMotion={reduceMotion} visualStyle={visualStyle} />
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to the About section">
        <span className="scroll-cue__label">SCROLL TO DISCOVER</span>
        <span className="scroll-cue__track"><motion.span animate={reduceMotion ? undefined : { y: [0, 13, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}><ArrowDown size={15} /></motion.span></span>
      </a>
      <div className="hero-index" aria-hidden="true">01 <span>/</span> 06</div>
    </section>
  )
}

export function AboutSection({ reduceMotion }) {
  return (
    <section className="section about-section section-anchor" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="A LITTLE ABOUT ME"
          title={<>Good work starts<br /><span>with good thinking.</span></>}
          description="The best digital experiences feel simple on the surface and thoughtful all the way through."
          reduceMotion={reduceMotion}
          headingId="about-title"
        />
        <div className="about-grid">
          <motion.div className="about-story" {...reveal(reduceMotion, 0.1)}>
            <span className="about-kicker"><span className="about-kicker__star">✳</span> THE PERSON BEHIND THE PIXELS</span>
            <h3>Hi, I’m Saad.<br />I make the web<br /><span>a more useful place.</span></h3>
            <div className="about-copy">
              <p>I’m a web developer drawn to the moment where a good idea becomes something people can actually use. I enjoy shaping clear interfaces, getting the small details right, and building experiences that feel at home on any screen.</p>
              <p>My approach brings design sensibility together with practical frontend and backend development. I believe the most memorable work is the work that feels considered, works beautifully, and makes its purpose easy to understand.</p>
            </div>
            <a href="#services" className="text-link">How I can help <ArrowRight size={15} /></a>
          </motion.div>

          <motion.div className="about-profile" {...reveal(reduceMotion, 0.2)}>
            <div className="profile-card">
              <div className="profile-card__top">
                <div><span className="profile-card__label">A DEVELOPER’S MINDSET</span><h4>Some things<br />I care about.</h4></div>
                <span className="profile-card__asterisk"><Asterisk size={26} /></span>
              </div>
              <div className="profile-principles">
                {[
                  ['01', 'Clarity over clutter'],
                  ['02', 'Details with purpose'],
                  ['03', 'Always keep learning'],
                ].map(([number, label], index) => (
                  <motion.div className="profile-principle" key={number} {...reveal(reduceMotion, 0.24 + index * 0.08)}>
                    <span className="profile-principle__number">{number}</span><span>{label}</span><ArrowUpRight size={15} aria-hidden="true" />
                  </motion.div>
                ))}
              </div>
              <div className="profile-card__footer"><span><span className="online-dot" /> SAAD</span><span>WEB DEVELOPER</span></div>
            </div>
            <div className="about-orbit" aria-hidden="true"><span>S</span><i /></div>
            <span className="profile-caption"><MousePointer2 size={13} /> ALWAYS CURIOUS ABOUT WHAT’S NEXT</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function ServicesSection({ reduceMotion }) {
  return (
    <section className="section services-section section-anchor" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="WHAT I CAN HELP WITH"
          title={<>From first thought<br /><span>to finished experience.</span></>}
          description="Flexible web development for good ideas at every stage — from the first sketch to the final detail."
          reduceMotion={reduceMotion}
          headingId="services-title"
        />
        <div className="services-grid">
          {services.map(({ number, title, description, icon: Icon, tags }, index) => (
            <motion.article className="service-card" key={number} {...reveal(reduceMotion, index % 3 * 0.08)}>
              <div className="service-card__head">
                <span className="service-number">{number} <i>/ 06</i></span>
                <span className="service-icon"><Icon size={19} strokeWidth={1.6} /></span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="service-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="service-card__line" aria-hidden="true" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectArtwork({ visual, name, glyph }) {
  return (
    <div className={`project-art project-art--${visual}`} aria-label={`${name} visual concept`} role="img">
      <div className="project-art__frame">
        <div className="project-browser-bar"><span /><span /><span /><div className="project-browser-url"><i />{name.toLowerCase().replaceAll(' ', '')}.studio</div><div className="project-browser-menu"><i /><i /><i /></div></div>
        <div className={`project-art__canvas project-art__canvas--${visual}`}>
          {visual === 'arc' && (
            <>
              <div className="arc-nav"><span>arc<span className="arc-dot">.</span></span><span>WORK&nbsp; &nbsp; STUDIO&nbsp; &nbsp; ABOUT</span><i><ArrowUpRight size={12} /></i></div>
              <div className="arc-hero"><span>INDEPENDENT DESIGN STUDIO</span><strong>Ideas made<br /><em>tangible.</em></strong><p>Strategy, identity & digital things.</p></div>
              <div className="arc-shape arc-shape--one" /><div className="arc-shape arc-shape--two" /><div className="arc-shape arc-shape--three" />
              <div className="arc-work"><span>SELECTED WORK</span><span>2025 — 2026</span></div>
            </>
          )}
          {visual === 'northstar' && (
            <>
              <div className="north-sidebar"><div className="north-logo">N<span>.</span></div><i /><i /><i /><i /></div>
              <div className="north-main">
                <div className="north-top"><div><span>YOUR WORKSPACE</span><strong>Dashboard overview</strong></div><i /></div>
                <div className="north-stats"><div><span>FOCUS</span><strong>Northstar</strong><i>PERSONAL CONCEPT</i></div><div><span>WORKFLOW</span><strong>Thoughtful</strong><i>MADE FOR CLARITY</i></div></div>
                <div className="north-chart"><div><span>RECENT ACTIVITY</span><span>VISUAL STUDY</span></div><svg viewBox="0 0 300 83" preserveAspectRatio="none" aria-hidden="true"><path d="M0 61 C24 56 35 66 56 48 S85 46 105 51 S132 23 154 36 S178 48 197 31 S220 37 239 20 S271 35 300 7" /><path className="north-chart__shade" d="M0 61 C24 56 35 66 56 48 S85 46 105 51 S132 23 154 36 S178 48 197 31 S220 37 239 20 S271 35 300 7 V83 H0Z" /></svg></div>
              </div>
            </>
          )}
          {visual === 'field' && (
            <>
              <div className="field-nav"><span>form <i>&</i> field</span><span>OBJECTS&nbsp; &nbsp; OUR STORY&nbsp; &nbsp; <b>BAG (0)</b></span></div>
              <div className="field-copy"><span>OBJECTS FOR SLOWER DAYS</span><strong>Make room<br />for <i>good.</i></strong><p>Thoughtful things for everyday living.</p><span className="field-link">DISCOVER THE COLLECTION <ArrowUpRight size={11} /></span></div>
              <div className="field-product field-product--one" /><div className="field-product field-product--two" /><div className="field-ground" />
              <div className="field-stamp"><span>FORM<br />& FIELD</span><Asterisk size={18} /></div>
            </>
          )}
          {visual === 'vesper' && (
            <video
              className="vesper-project-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Vesper interactive website walkthrough"
            >
              <source src={`${import.meta.env.BASE_URL}vesper-preview.webm`} type="video/webm" />
            </video>
          )}
        </div>
        <span className="project-art__number">{glyph}<i>.</i></span>
        <span className="project-art__index">VISUAL STUDY&nbsp; / &nbsp;{visual === 'arc' ? '01' : visual === 'northstar' ? '02' : visual === 'field' ? '03' : '04'}</span>
      </div>
      <span className="project-art__glow" aria-hidden="true" />
    </div>
  )
}

function ProjectCard({ project, index, reduceMotion }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const tiltArtwork = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--tilt-x', `${x * 4}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${y * -4}deg`)
  }
  const resetArtworkTilt = (event) => {
    event.currentTarget.style.removeProperty('--tilt-x')
    event.currentTarget.style.removeProperty('--tilt-y')
  }

  return (
    <motion.article className={`project-card project-card--${project.visual}`} {...reveal(reduceMotion, index * 0.08)}>
      {project.visual === 'vesper' && project.demoUrl ? (
        <a
          className="project-preview-button"
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} portfolio in a new tab`}
          onPointerMove={tiltArtwork}
          onPointerLeave={resetArtworkTilt}
        >
          {project.visual === 'vesper' ? (
            <video
              className="project-preview-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Looping preview of the interactive particle portfolio"
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            >
              <source src={`${import.meta.env.BASE_URL}videos/vesper-preview.mp4`} type="video/mp4" />
            </video>
          ) : (
            <ProjectArtwork visual={project.visual} name={project.name} glyph={project.glyph} />
          )}
        </a>
      ) : (
        <button
          className="project-preview-button"
          type="button"
          aria-label={`Open ${project.name} project details`}
          aria-expanded={detailsOpen}
          onClick={() => setDetailsOpen((open) => !open)}
          onPointerMove={tiltArtwork}
          onPointerLeave={resetArtworkTilt}
        >
          <ProjectArtwork visual={project.visual} name={project.name} glyph={project.glyph} />
        </button>
      )}
      <div className="project-card__body">
        <div className="project-title-line">
          <div><span className="project-category">{project.category}</span><h3>{project.name}<span>.</span></h3></div>
          <button
            type="button"
            className={`project-expand${detailsOpen ? ' is-open' : ''}`}
            onClick={() => setDetailsOpen((open) => !open)}
            aria-expanded={detailsOpen}
            aria-label={`${detailsOpen ? 'Close' : 'Show'} details for ${project.name}`}
          ><ChevronRight size={18} /></button>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-bottom">
          <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {project.demoUrl || project.repoUrl ? (
            <div className="project-live-links">
              {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">LIVE DEMO <ExternalLink size={12} /></a>}
              {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">SOURCE CODE <Github size={12} /></a>}
            </div>
          ) : <span className="project-placeholder">DEMO + REPO URL TO BE ADDED</span>}
        </div>
        <AnimatePresence>
          {detailsOpen && (
            <motion.div
              className="project-details"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
            >
              <p><span>PROJECT NOTE</span>{project.projectNote || 'This is an original portfolio concept for a fictional brand. Live demo and repository addresses have not been provided.'}</p>
              {project.demoUrl || project.repoUrl ? (
                <div className="project-details__links">
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer"><ExternalLink size={13} />Live demo</a>}
                  {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={13} />Source code</a>}
                </div>
              ) : <div><button type="button" disabled title="Add a live demo URL to enable this link"><ExternalLink size={13} />Live demo · add URL</button><button type="button" disabled title="Add a source code URL to enable this link"><Github size={13} />Source · add URL</button></div>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  )
}

export function ProjectsSection({ reduceMotion }) {
  return (
    <section className="section projects-section section-anchor" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="A FEW EXPLORATIONS"
          title={<>Thoughtful ideas.<br /><span>Realized on screen.</span></>}
          description="A selection of personal visual concepts. Each one explores a different way to make digital feel more human."
          reduceMotion={reduceMotion}
          headingId="projects-title"
        />
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} reduceMotion={reduceMotion} />)}
        </div>
        <motion.p className="projects-note" {...reveal(reduceMotion)}><span className="projects-note__asterisk">✳</span>These are personal design and development concepts. Live deployments and source repositories are not linked yet.</motion.p>
      </div>
    </section>
  )
}

const skillDetails = {
  HTML: 'Semantic structure for accessible pages.',
  CSS: 'Responsive layouts, styling, and visual polish.',
  JavaScript: 'Interactive behaviour and dynamic features.',
  React: 'Reusable components and interactive interfaces.',
  'Tailwind CSS': 'Consistent utility-first styling.',
  'Responsive Web Design': 'Layouts that adapt across screen sizes.',
  Java: 'Object-oriented programming and backend logic.',
  'Spring Boot': 'Backend services and REST APIs.',
}
function SkillLogo({ skill, large = false }) {
  const size = large ? 38 : 28
  if (skill.name === 'React') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#61DAFB" strokeWidth="1.8"><ellipse cx="20" cy="20" rx="17" ry="6.8"/><ellipse cx="20" cy="20" rx="17" ry="6.8" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="17" ry="6.8" transform="rotate(120 20 20)"/></g><circle cx="20" cy="20" r="3" fill="#61DAFB"/></svg>
  if (skill.name === 'HTML') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><path fill="#E44D26" d="M5 3h30l-3 31-12 3-12-3z"/><path fill="#F16529" d="M20 5h12l-2.5 26-9.5 2.4z"/><path fill="#FFF" d="M11 11h18l-.6 4H15.5l.4 4h11l-1.2 9-5.7 1.7-5.7-1.7-.4-5h4l.2 2 1.9.5 1.9-.5.4-3H11.5z"/></svg>
  if (skill.name === 'CSS') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><path fill="#1572B6" d="M5 3h30l-3 31-12 3-12-3z"/><path fill="#33A9DC" d="M20 5h12l-2.5 26-9.5 2.4z"/><path fill="#FFF" d="M11 11h18l-.5 4H15.5l.3 3.5h11.1l-1.2 9-5.7 1.7-5.7-1.7-.4-5h4l.2 2 1.9.5 1.9-.5.4-3H11.5z"/></svg>
  if (skill.name === 'JavaScript') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="2" fill="#F7DF1E"/><text x="32" y="31" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="17" fontWeight="700" fill="#111827">JS</text></svg>
  if (skill.name === 'Tailwind CSS') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><path fill="#38BDF8" d="M20 9c-5.3 0-8.6 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.6 3.8 2.8C22.7 18.8 25 21 30 21c5.3 0 8.6-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.6-3.8-2.8C27.3 11.2 25 9 20 9zM10 21c-5.3 0-8.6 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.6 3.8 2.8C12.7 30.8 15 33 20 33c5.3 0 8.6-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.6-3.8-2.8C17.3 23.2 15 21 10 21z" transform="translate(3 -1) scale(.85)"/></svg>
  if (skill.name === 'Java') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#E76F00" strokeWidth="2.1" strokeLinecap="round"><path d="M19 7c-5 5 6 5 1 10"/><path d="M24 5c-6 6 7 7 1 13"/></g><path fill="#5382A1" d="M8 24c7 3 17 3 24 0l-2 5c-7 3-13 3-20 0z"/><path fill="none" stroke="#5382A1" strokeWidth="2" strokeLinecap="round" d="M12 32c5 3 13 3 18 0M15 36c4 2 8 2 12 0"/></svg>
  if (skill.name === 'Spring Boot') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><path fill="#6DB33F" d="M34 5C19 5 8 12 8 24c-1 6 3 10 8 9 12-2 18-15 18-28z"/><path fill="none" stroke="#EAF7E4" strokeWidth="2" strokeLinecap="round" d="M11 30C17 22 23 17 31 11M18 23l-1-7M23 18l7 1"/></svg>
  if (skill.name === 'Responsive Web Design') return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#8CC8A4" strokeWidth="2" strokeLinejoin="round"><rect x="3" y="7" width="24" height="19" rx="2"/><path d="M9 31h12M15 26v5"/><rect x="29" y="15" width="8" height="16" rx="1.5"/></g><path d="M7 12h16M31 18h4" stroke="#8CC8A4" strokeWidth="1.5"/></svg>
  return <span className="skills-logo-text">{skill.symbol}</span>
}
export function SkillsSection({ reduceMotion }) {
  const [activeSkill, setActiveSkill] = useState(null)
  const [orbitRotation, setOrbitRotation] = useState(0)
  const [stageSize, setStageSize] = useState(570)
  const stageRef = useRef(null)
  const resetTimer = useRef(null)
  const inertiaFrame = useRef(null)
  const dragState = useRef({ active: false, startX: 0, lastX: 0, lastTime: 0, startRotation: 0, moved: false, velocity: 0 })
  const selected = activeSkill ? skills.find((skill) => skill.name === activeSkill) : null

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    const measure = () => setStageSize(stage.clientWidth || 570)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduceMotion) return undefined
    let frame
    let previous = 0
    const idleSpin = (time) => {
      if (previous && !dragState.current.active && !inertiaFrame.current) {
        const delta = Math.min(time - previous, 40)
        setOrbitRotation((angle) => (angle + delta * 0.012) % 360)
      }
      previous = time
      frame = window.requestAnimationFrame(idleSpin)
    }
    frame = window.requestAnimationFrame(idleSpin)
    return () => window.cancelAnimationFrame(frame)
  }, [reduceMotion])

  useEffect(() => () => {
    if (inertiaFrame.current) window.cancelAnimationFrame(inertiaFrame.current)
  }, [])

  const chooseSkill = (name) => setActiveSkill((current) => current === name ? null : name)
  const handleOrbitPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (inertiaFrame.current) window.cancelAnimationFrame(inertiaFrame.current)
    inertiaFrame.current = null
    dragState.current = {
      active: true,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: performance.now(),
      startRotation: orbitRotation,
      moved: false,
      velocity: 0,
    }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
  const handleOrbitPointerMove = (event) => {
    const drag = dragState.current
    if (!drag.active) return
    const now = performance.now()
    const delta = event.clientX - drag.lastX
    const elapsed = Math.max(1, now - drag.lastTime)
    if (Math.abs(event.clientX - drag.startX) > 4) drag.moved = true
    if (drag.moved) {
      setOrbitRotation((angle) => angle + delta * 0.55)
      drag.velocity = (delta * 0.55) / elapsed
    }
    drag.lastX = event.clientX
    drag.lastTime = now
  }
  const handleOrbitPointerUp = () => {
    const drag = dragState.current
    if (!drag.active) return
    drag.active = false
    let velocity = Math.max(-1.35, Math.min(1.35, drag.velocity))
    let previous = performance.now()
    const coast = (time) => {
      const elapsed = Math.min(40, time - previous)
      previous = time
      velocity *= Math.pow(0.94, elapsed / 16.67)
      if (Math.abs(velocity) < 0.012) {
        inertiaFrame.current = null
        return
      }
      setOrbitRotation((angle) => angle + velocity * elapsed)
      inertiaFrame.current = window.requestAnimationFrame(coast)
    }
    if (drag.moved && Math.abs(velocity) >= 0.012) {
      inertiaFrame.current = window.requestAnimationFrame(coast)
    }
    window.setTimeout(() => { drag.moved = false }, 100)
  }

  const orbitRadius = Math.min(205, Math.max(118, stageSize * 0.36))

  return (
    <section className="section skills-section section-anchor" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading index="04" eyebrow="TOOLS OF THE TRADE" title={<>A versatile toolkit<br /><span>for the modern web.</span></>} description="Explore the technologies I use to shape, build, and refine digital experiences." reduceMotion={reduceMotion} headingId="skills-title" />
        <div className="skills-orbit-layout">
          <motion.div className="skills-orbit-copy" {...reveal(reduceMotion, 0.08)}>
            <span className="eyebrow"><span className="eyebrow-mark">✳</span> MY WORKING TOOLKIT</span>
            <h3>Built with curiosity.<br /><span>Made with purpose.</span></h3>
            <p>Drag the orbit with your mouse to spin it, or click a technology to explore it.</p>
            <div className="skills-orbit-status"><span className="online-dot" /> FRONTEND · BACKEND · E-COMMERCE</div>
          </motion.div>
          <motion.div
            ref={stageRef}
            className="skills-orbit-stage"
            aria-label="Interactive skills orbit. Drag to rotate, click a logo to see details."
            {...reveal(reduceMotion, 0.18)}
            onPointerDown={handleOrbitPointerDown}
            onPointerMove={handleOrbitPointerMove}
            onPointerUp={handleOrbitPointerUp}
            onPointerCancel={handleOrbitPointerUp}
            onLostPointerCapture={handleOrbitPointerUp}
          >
            <div className="skills-orbit-ring skills-orbit-ring--outer" aria-hidden="true" />
            <div className="skills-orbit-ring skills-orbit-ring--inner" aria-hidden="true" />
            <div className="skills-orbit-rotor" aria-hidden="true" />
            <div className={"skills-orbit-center" + (selected ? " is-selected" : "")} aria-live="polite">
              {selected ? <>
                <span className="skills-orbit-center__logo"><SkillLogo skill={selected} large /></span>
                <strong>{selected.name}</strong><span className="skills-orbit-center__group">{selected.group}</span>
                <p>{skillDetails[selected.name]}</p>
                <button type="button" onClick={() => setActiveSkill(null)}>BACK TO MY SKILLS <ArrowRight size={12} /></button>
              </> : <>
                <span className="skills-orbit-center__spark"><Asterisk size={27} /></span>
                <strong>MY SKILLS</strong><span className="skills-orbit-center__group">DRAG TO ROTATE</span>
                <p>Choose a technology around the orbit.</p>
              </>}
            </div>
            {skills.map((skill, index) => {
              const angle = (360 / skills.length) * index + orbitRotation - 90
              const radians = angle * Math.PI / 180
              const x = Math.cos(radians) * orbitRadius
              const y = Math.sin(radians) * orbitRadius
              const depth = (1 - Math.sin(radians)) / 2
              const isActive = activeSkill === skill.name
              return <button
                className={"skills-orbit-node" + (isActive ? " is-active" : "")}
                key={skill.name}
                type="button"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  zIndex: 4 + Math.round(depth * 5),
                }}
                aria-label={isActive ? "Close " + skill.name + " details" : "Show " + skill.name + " details"}
                aria-pressed={isActive}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation()
                  if (dragState.current.moved) return
                  chooseSkill(skill.name)
                }}
              >
                <span className="skills-orbit-node__glyph"><SkillLogo skill={skill} /></span>
                <span className="skills-orbit-node__label">{skill.name}</span>
              </button>
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ContactField({ label, name, value, onChange, error, type = 'text', placeholder, multiline = false, maxLength }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className={`form-field${error ? ' has-error' : ''}`}>
      <label htmlFor={name}>{label}<span aria-hidden="true">*</span></label>
      <Tag
        id={name}
        name={name}
        type={multiline ? undefined : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={multiline ? 4 : undefined}
        required
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        autoComplete={name === 'email' ? 'email' : name === 'name' ? 'name' : 'off'}
      />
      {error && <span className="field-error" id={`${name}-error`}>{error}</span>}
    </div>
  )
}

export function ContactSection({ reduceMotion }) {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setNotice('')
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please add your name.'
    if (!values.email.trim()) next.email = 'Please add your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Enter a valid email address.'
    if (!values.subject.trim()) next.subject = 'Please add a subject.'
    if (!values.message.trim()) next.message = 'Please write a message.'
    else if (values.message.trim().length < 20) next.message = 'Add a little more detail (at least 20 characters).'
    setErrors(next)
    return next
  }

  const submitForm = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(firstError)?.focus()
      setNotice('Please check the fields marked below.')
      return
    }
    setNotice('Your details look good. This form is a preview, so your message has not been sent. Connect an email service to enable delivery.')
  }

  return (
    <section className="section contact-section section-anchor" id="contact" aria-labelledby="contact-title">
      <div className="contact-orb contact-orb--one" aria-hidden="true" /><div className="contact-orb contact-orb--two" aria-hidden="true" />
      <div className="container contact-container">
        <SectionHeading
          index="05"
          eyebrow="HAVE SOMETHING IN MIND?"
          title={<>Let’s make<br /><span>something meaningful.</span></>}
          description="Have a project, a question, or an idea taking shape? I’d love to hear what you’re working on."
          reduceMotion={reduceMotion}
          headingId="contact-title"
          invert
        />

        <div className="contact-grid">
          <motion.div className="contact-copy" {...reveal(reduceMotion, 0.08)}>
            <span className="contact-kicker"><span className="online-dot" /> OPEN THE CONVERSATION</span>
            <p>Share a little about what you have in mind. Once a delivery service is connected, this form can send your message securely.</p>
            <div className="contact-methods">
              <a className="contact-method" href="mailto:saaddeveloperpk014@gmail.com">
                <span className="contact-method__icon"><Mail size={17} /></span>
                <span><strong>Email</strong><small>saaddeveloperpk014@gmail.com</small></span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="contact-method" href="https://instagram.com/saad.developer.pk" target="_blank" rel="noreferrer">
                <span className="contact-method__icon"><Instagram size={17} /></span>
                <span><strong>Instagram</strong><small>@saad.developer.pk</small></span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-location"><Globe2 size={15} /><span>WEB DEVELOPER</span><i /> <span>LOCATION NOT PROVIDED</span></div>
          </motion.div>

          <motion.form className="contact-form" onSubmit={submitForm} noValidate {...reveal(reduceMotion, 0.16)}>
            <div className="contact-form__top"><span>START A CONVERSATION</span><span>FORM 01 / 01</span></div>
            <div className="form-row">
              <ContactField label="Your name" name="name" value={values.name} onChange={updateField} error={errors.name} placeholder="How should I address you?" maxLength={80} />
              <ContactField label="Email address" name="email" value={values.email} onChange={updateField} error={errors.email} type="email" placeholder="you@example.com" maxLength={120} />
            </div>
            <ContactField label="Subject" name="subject" value={values.subject} onChange={updateField} error={errors.subject} placeholder="A little context helps" maxLength={120} />
            <ContactField label="Your message" name="message" value={values.message} onChange={updateField} error={errors.message} placeholder="Tell me a little about what you’re thinking…" multiline maxLength={1200} />
            <div className="contact-form__bottom">
              <p role="status" aria-live="polite">{notice || 'Required fields are marked with an asterisk.'}</p>
              <button className="button button--light" type="submit"><span>Review message</span><ArrowUpRight size={16} /></button>
            </div>
            <p className="form-disclaimer">PREVIEW ONLY · NO MESSAGE WILL BE SENT FROM THIS PAGE</p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export function Footer({ reduceMotion }) {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container">
        <motion.div className="footer-main" {...reveal(reduceMotion, 0.04)}>
          <div className="footer-brand-block">
            <a className="brand footer-brand" href="#home" aria-label="Saad Developer, back to home"><span className="brand-mark" aria-hidden="true">
            <svg className="brand-mark-svg" viewBox="0 0 40 40" fill="none">
              <rect x="1" y="1" width="38" height="38" rx="11" fill="#080D0B" stroke="url(#saadMarkBorder)" strokeWidth="1.2" />
              <defs>
                <linearGradient id="saadMarkBorder" x1="3" y1="2" x2="37" y2="38" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#75E4B5" />
                  <stop offset="0.55" stopColor="#36B982" />
                  <stop offset="1" stopColor="#A0E8C5" />
                </linearGradient>
                <linearGradient id="saadMarkLetter" x1="12" y1="9" x2="29" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F3FAF5" />
                  <stop offset="1" stopColor="#C8F5DC" />
                </linearGradient>
              </defs>
              <path d="M27.4 13.1C25.2 10.9 22.7 9.8 19.6 9.8C14.8 9.8 11.5 12.6 11.5 16.5C11.5 19.9 13.7 21.6 18.2 22.8L21.5 23.7C23.8 24.3 24.8 25.2 24.8 26.7C24.8 28.6 22.9 29.8 20 29.8C16.7 29.8 13.9 28.4 11.5 26.1" stroke="url(#saadMarkLetter)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M27.2 27.2L29.4 29.4" stroke="#65DDA8" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </span><span className="brand-wordmark">SAAD <span>DEVELOPER</span></span></a>
            <p>Thoughtful websites.<br />Made with intention.</p>
          </div>
          <div className="footer-nav-block"><span className="footer-label">EXPLORE</span><nav aria-label="Footer navigation">{['About', 'Services', 'Projects', 'Skills', 'Contact'].map((name) => <a href={`#${name.toLowerCase()}`} key={name}>{name}<ArrowUpRight size={12} /></a>)}</nav></div>
          <div className="footer-social-block"><span className="footer-label">AROUND THE WEB</span><p>Social profile links<br />to be added.</p><div className="footer-social-placeholder"><span>GITHUB · ADD PROFILE URL</span><span>LINKEDIN · ADD PROFILE URL</span></div></div>
          <a className="footer-top-link" href="#home" aria-label="Back to top"><ArrowUpRight size={19} /></a>
        </motion.div>
        <motion.div className="footer-bottom" {...reveal(reduceMotion, 0.12)}><span>© {year} SAAD DEVELOPER</span><span>DESIGNED & BUILT WITH INTENTION <Asterisk size={12} /></span><a href="#home">BACK TO THE TOP <ArrowUpRight size={13} /></a></motion.div>
      </div>
    </footer>
  )
}

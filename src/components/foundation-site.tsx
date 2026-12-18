import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  Heart,
  HeartHandshake,
  Eye,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Shirt,
  Soup,
  Target,
  Users,
  X,
} from "lucide-react";
import foundationLogo from "@/assets/fn-foundation-logo.jpg.asset.json";
import foundersPhoto from "@/assets/fn-founders.jpg.asset.json";
import essentialsDrive from "@/assets/essentials-drive.jpg.asset.json";
import soupDrive from "@/assets/soup-drive-community.jpg.asset.json";
import communityAidVolunteers from "@/assets/community-aid-volunteers.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSubmissionSchema, saveContactSubmission } from "@/lib/contact.functions";
import { foundationEvents } from "@/lib/events";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Events", href: "#events" },
  { label: "Our Founders", href: "#founders" },
  { label: "Get Involved", href: "#get-involved" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    icon: Soup,
    title: "Food Relief",
    description: "Cooking and sharing meals with people experiencing homelessness in the community.",
  },
  {
    icon: Shirt,
    title: "Clothing & Essentials",
    description: "Collecting and distributing clothing and essential items, including sanitary pads.",
  },
  {
    icon: HeartHandshake,
    title: "Dignity & Empowerment",
    description: "Creating programmes that promote dignity and empowerment in underprivileged communities.",
  },
  {
    icon: BookOpen,
    title: "Education & Faith",
    description: "Encouraging education, spiritual development and community wellbeing through our work.",
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, align = "left", titleId }: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
}) {
  return (
    <div className={align === "center" ? "section-heading section-heading--center" : "section-heading"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId} className="section-title font-heading">{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 28);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : "site-header--top"}`}>
      <div className="nav-inner page-container">
        <Link to="/" className="brand-lockup" aria-label="F&N Foundation home">
          <img className="brand-logo" src={foundationLogo.url} alt="F&N Foundation logo" width="52" height="52" />
          <span className="brand-name">F&N Foundation</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">{item.label}</a>
          ))}
        </nav>
        <Button asChild className="nav-donate hidden md:inline-flex">
          <a href="#donate">Donate <Heart aria-hidden="true" /></a>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="menu-trigger md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen ? (
        <>
        <Button type="button" variant="ghost" className="mobile-nav-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
              {item.label}<ArrowDownRight aria-hidden="true" />
            </a>
          ))}
          <Button asChild className="mobile-donate">
            <a href="#donate" onClick={() => setMenuOpen(false)}>Donate <Heart aria-hidden="true" /></a>
          </Button>
        </nav>
        </>
      ) : null}
    </header>
  );
}

function EventCard({ event, index }: { event: (typeof foundationEvents)[number]; index: number }) {
  return (
    <Reveal className={`event-card event-card--${index}`} delay={index * 0.08}>
      <Link to="/events/$slug" params={{ slug: event.slug }} className="event-card-link">
        <div className="event-card-image-wrap">
          <img className="event-card-image" src={event.coverImage} alt={event.coverAlt} loading="lazy" />
          <span className="event-date-badge">{event.dateLabel}</span>
          <span className="event-arrow" aria-hidden="true"><ArrowUpRightIcon /></span>
        </div>
        <div className="event-card-copy">
          <p className="event-card-kicker">Community outreach</p>
          <h3 className="font-heading">{event.title}</h3>
          <p>{event.description}</p>
          <span className="text-link">View event <ArrowRight aria-hidden="true" /></span>
        </div>
      </Link>
    </Reveal>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight className="arrow-up-right-icon" />;
}

function ContactForm() {
  const saveSubmission = useServerFn(saveContactSubmission);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [validationMessage, setValidationMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = contactSubmissionSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      setValidationMessage(firstIssue ?? "Please check the details and try again.");
      setStatus("error");
      return;
    }

    setValidationMessage("");
    setStatus("sending");
    try {
      const result = await saveSubmission({ data: parsed.data });
      if (!result.success) {
        setStatus("error");
        setValidationMessage("We couldn’t send your message just now. Please try again shortly.");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setValidationMessage("We couldn’t send your message just now. Please try again shortly.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label className="form-field" htmlFor="contact-name">
        <span>Your name</span>
        <Input id="contact-name" name="name" autoComplete="name" maxLength={100} required placeholder="Your name" disabled={status === "sending"} />
      </label>
      <label className="form-field" htmlFor="contact-email">
        <span>Email address</span>
        <Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={255} required placeholder="you@example.com" disabled={status === "sending"} />
      </label>
      <label className="form-field" htmlFor="contact-message">
        <span>How can we help?</span>
        <Textarea id="contact-message" name="message" maxLength={2000} minLength={1} rows={5} required placeholder="Write your message here" disabled={status === "sending"} />
      </label>
      {status === "sent" ? <p className="form-status form-status--success" role="status">Thank you. Your message has been received.</p> : null}
      {status === "error" ? <p className="form-status form-status--error" role="alert">{validationMessage}</p> : null}
      <Button type="submit" className="button-pill contact-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
        {status !== "sending" ? <ArrowRight aria-hidden="true" /> : null}
      </Button>
    </form>
  );
}

export function FoundationSite() {
  const heroImage = communityAidVolunteers.url;
  return (
    <main className="foundation-site">
      <SiteNavigation />
      <section id="home" className="hero-section" aria-labelledby="hero-title">
        <div className="hero-photo-layer" aria-hidden="true">
          <img src={heroImage} alt="" fetchPriority="high" />
        </div>
        <div className="hero-content page-container">
          <Reveal className="hero-copy">
            <p className="hero-eyebrow"><span className="eyebrow-rule" /> F&N Foundation · South Africa</p>
            <h1 id="hero-title" className="hero-title font-heading">Charity begins<br />in the heart.</h1>
            <p className="hero-description">Identifying social needs and promoting dignity, empowerment and education in underprivileged communities.</p>
            <div className="hero-actions">
              <Button asChild className="button-pill button-light"><a href="#get-involved">Get Involved <ArrowRight aria-hidden="true" /></a></Button>
              <Button asChild variant="outline" className="button-pill button-outline-light"><a href="#events">See Our Events</a></Button>
            </div>
          </Reveal>
          <a href="#about" className="hero-scroll" aria-label="Scroll to About Us"><span>Scroll to discover</span><ArrowDown aria-hidden="true" /></a>
          <p className="hero-image-caption">A little care, shared together.</p>
        </div>
      </section>

      <section id="about" className="about-section section-pad" aria-labelledby="about-title">
        <div className="page-container about-layout">
          <Reveal className="about-intro">
            <p className="eyebrow">A heart for community</p>
            <h2 id="about-title" className="section-title font-heading">Care that starts<br />with seeing one another.</h2>
            <span className="founded-badge"><span className="badge-dot" /> Founded in 2025</span>
          </Reveal>
          <Reveal className="about-body" delay={0.08}>
            <span className="about-index">01 <span /> ABOUT US</span>
            <p>F&amp;N Foundation is a non-profit organisation founded in 2025 that is committed to identifying social needs and promoting dignity, empowerment and education in underprivileged communities.</p>
            <a href="#mission" className="text-link about-link">Our purpose <ArrowDownRight aria-hidden="true" /></a>
          </Reveal>
        </div>
      </section>

      <section id="mission" className="purpose-section section-pad" aria-label="Mission and vision">
        <div className="page-container">
          <Reveal><SectionHeading eyebrow="Why we’re here" title="Our purpose, held close." align="center" /></Reveal>
          <div className="purpose-grid">
            <Reveal className="purpose-panel purpose-panel--mission">
              <div className="purpose-topline"><span>01 / MISSION</span><Target aria-hidden="true" /></div>
              <h3 className="font-heading">To serve with purpose.</h3>
              <p>F&amp;N Foundation seeks to serve the community by identifying social needs and creating programs to promote dignity, empowerment, education, spiritual development and community wellbeing.</p>
              <div className="purpose-decoration" aria-hidden="true">01</div>
            </Reveal>
            <Reveal className="purpose-panel purpose-panel--vision" delay={0.1}>
              <div className="purpose-topline"><span>02 / VISION</span><Eye aria-hidden="true" /></div>
              <h3 className="font-heading">A community lifted up.</h3>
              <p>The aim of the foundation is to improve the lives of disadvantaged communities by the word of God and encourage social uplifting through charity work.</p>
              <div className="purpose-decoration" aria-hidden="true">02</div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="what-we-do" className="services-section section-pad" aria-labelledby="services-title">
        <div className="page-container">
            <SectionHeading titleId="services-title" eyebrow="The work we do" title="Practical care. Lasting dignity." description="Our programmes respond to social needs and support the wellbeing of the community." />
          <div className="services-grid" aria-labelledby="services-title">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} className="service-item" delay={index * 0.06}>
                  <span className="service-icon"><Icon aria-hidden="true" /></span>
                  <span className="service-number">0{index + 1}</span>
                  <h3 className="font-heading">{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-bottom-line" />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="events" className="events-section section-pad" aria-labelledby="events-title">
        <div className="page-container">
          <Reveal className="events-heading-row">
            <SectionHeading titleId="events-title" eyebrow="Together in action" title="Moments of care." description="A look back at the community outreach made possible through generosity and shared effort." />
            <a href="#get-involved" className="text-link events-more">Be part of what’s next <ArrowRight aria-hidden="true" /></a>
          </Reveal>
          <div className="events-grid">
            {foundationEvents.map((event, index) => <EventCard key={event.slug} event={event} index={index} />)}
          </div>
        </div>
      </section>

      <section id="founders" className="founders-section section-pad" aria-labelledby="founders-title">
        <div className="page-container founders-layout">
          <Reveal className="founders-image-wrap">
            <img src={foundersPhoto.url} alt="The two founders of F&N Foundation" loading="lazy" />
            <span className="founders-image-note">The people behind the purpose</span>
          </Reveal>
          <Reveal className="founders-copy" delay={0.08}>
            <p className="eyebrow">The people behind the purpose</p>
            <h2 id="founders-title" className="section-title font-heading">Our founders.</h2>
            <p className="founders-intro">A shared belief in serving others is at the heart of F&amp;N Foundation.</p>
            <div className="founder-bios">
              <article className="founder-bio"><span>CO-FOUNDER</span><h3 className="font-heading">Ndumiso Donaldson Zwane</h3><p>Ndumiso is a co-founder of F&amp;N Foundation, serving underprivileged communities through charity, empowerment, education and development. Inspired by challenges he witnessed growing up, he is committed to restoring dignity, building hope and uplifting families. Guided by faith, he turns compassion into practical community action.</p></article>
              <article className="founder-bio"><span>CO-FOUNDER</span><h3 className="font-heading">Lehlogonolo Faith Molemoge</h3><p>Faith is a co-founder of F&amp;N Foundation. Having grown up in Mamelodi East and attended Yellow Secondary School in Eersterust, her own experiences shaped her commitment to supporting families facing hardship. She works to restore dignity, create opportunity and bring hope through compassionate service.</p></article>
            </div>
            <div className="values-row"><span>Our values</span><p>Dignity · Empowerment · Education · Faith · Community wellbeing</p></div>
          </Reveal>
        </div>
      </section>

      <section className="impact-strip" aria-label="Foundation at a glance">
        <div className="page-container impact-inner">
          <div className="impact-heading"><Heart aria-hidden="true" /><span>Care, shared locally.</span></div>
          <div className="impact-facts"><p><strong>2</strong><span>Outreach events</span></p><span className="impact-divider" /><p><strong>2025</strong><span>Founded</span></p></div>
        </div>
      </section>

      <section id="get-involved" className="involved-section section-pad" aria-labelledby="involved-title">
        <div className="page-container">
          <Reveal><SectionHeading eyebrow="There’s room for you" title="Good things happen together." description="Your time, generosity and partnership can help us serve our community." align="center" /></Reveal>
          <div className="involved-grid">
            <Reveal className="involved-card involved-card--donate" delay={0}>
              <span className="involved-icon"><Heart aria-hidden="true" /></span>
              <p className="involved-kicker">GIVE WITH CARE</p>
              <h3 className="font-heading">Donate</h3>
              <p>Support the work of F&amp;N Foundation with a contribution.</p>
              <div id="donate" className="bank-details">
                <p><span>Bank</span><strong>Tyme Bank</strong></p>
                <p><span>Account name</span><strong>F&amp;N Foundation</strong></p>
                <p><span>Account number</span><strong>51041544470</strong></p>
                <p><span>Branch code</span><strong>678910</strong></p>
                <p><span>Reference</span><strong>Your Full Name</strong></p>
              </div>
              <Button asChild className="button-pill involved-button"><a href="#contact">Ask about donating <ArrowRight aria-hidden="true" /></a></Button>
            </Reveal>
            <Reveal className="involved-card" delay={0.08}>
              <span className="involved-icon"><Users aria-hidden="true" /></span>
              <p className="involved-kicker">LEND A HAND</p>
              <h3 className="font-heading">Volunteer</h3>
              <p>Share your time and be part of community outreach.</p>
              <a href="#contact" className="text-link involved-link">Get in touch <ArrowRight aria-hidden="true" /></a>
              <span className="involved-card-number" aria-hidden="true">02</span>
            </Reveal>
            <Reveal className="involved-card" delay={0.16}>
              <span className="involved-icon"><HeartHandshake aria-hidden="true" /></span>
              <p className="involved-kicker">GROW TOGETHER</p>
              <h3 className="font-heading">Partner with us</h3>
              <p>Connect with the foundation to explore ways of working together.</p>
              <a href="#contact" className="text-link involved-link">Start a conversation <ArrowRight aria-hidden="true" /></a>
              <span className="involved-card-number" aria-hidden="true">03</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section section-pad" aria-labelledby="contact-title">
        <div className="page-container contact-layout">
          <Reveal className="contact-copy">
            <p className="eyebrow">Let’s talk</p>
            <h2 id="contact-title" className="section-title font-heading">A little note can<br />begin something good.</h2>
            <p className="contact-description">Have a question, want to volunteer, or interested in partnering? We’d love to hear from you.</p>
            <div className="contact-details">
              <p><Mail aria-hidden="true" /><span><small>Email</small><a href="mailto:fnfoundation25@gmail.com">fnfoundation25@gmail.com</a></span></p>
              <p><Phone aria-hidden="true" /><span><small>Phone</small><a href="tel:+27601825865">060 182 5865</a><a href="tel:+27659772412">065 977 2412</a></span></p>
              <p><MapPin aria-hidden="true" /><span><small>Location</small>Mamelodi East, Pretoria, 0122, South Africa</span></p>
            </div>
            <a className="social-placeholder" href="https://www.instagram.com/f_n.foundation/" target="_blank" rel="noreferrer"><Instagram aria-hidden="true" />@f_n.foundation</a>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.08}>
            <div className="form-heading"><span>CONTACT F&amp;N FOUNDATION</span><ArrowDownRight aria-hidden="true" /></div>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-container">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#home" className="footer-brand-lockup"><img src={foundationLogo.url} alt="F&N Foundation logo" width="56" height="56" /><span>F&amp;N Foundation</span></a>
              <p>Charity begins in the heart.</p>
            </div>
            <div className="footer-links"><span>EXPLORE</span><div>{navigation.slice(0, 5).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div></div>
            <div className="footer-contact"><span>GET IN TOUCH</span><a href="mailto:fnfoundation25@gmail.com">fnfoundation25@gmail.com</a><a href="tel:+27601825865">060 182 5865</a><a href="tel:+27659772412">065 977 2412</a><span>Mamelodi East, Pretoria, 0122, South Africa</span><div className="footer-socials"><span>SOCIALS</span><a className="footer-social-link" href="https://www.instagram.com/f_n.foundation/" target="_blank" rel="noreferrer" aria-label="F&N Foundation on Instagram"><Instagram aria-hidden="true" /></a></div></div>
            <a href="#home" className="footer-back-top" aria-label="Back to top"><ArrowDown aria-hidden="true" /></a>
          </div>
          <div className="footer-bottom"><span>© 2025 F&amp;N Foundation. All rights reserved.</span><span>Faith · Dignity · Community</span></div>
        </div>
      </footer>
    </main>
  );
}

export { foundationLogo, foundersPhoto, essentialsDrive, soupDrive, communityAidVolunteers };
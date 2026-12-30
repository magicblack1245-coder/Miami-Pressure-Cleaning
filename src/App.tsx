import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Droplets,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { BackToTop, Footer, Header, Loader } from '@/components/SiteChrome';
import { faqs, FORM_URL, galleryItems, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_LINK, services, Service } from '@/data';

type Route = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'privacy';

function routeFromPath(path: string): Route {
  if (path === '/about') return 'about';
  if (path === '/services') return 'services';
  if (path === '/gallery') return 'gallery';
  if (path === '/contact') return 'contact';
  if (path === '/privacy') return 'privacy';
  return 'home';
}

function useReveal(route: Route) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { elements.forEach((element) => element.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [route]);
}

function useNavigation() {
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname));
  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setRoute(routeFromPath(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return { route, navigate };
}

function ButtonLink({ children, onClick, outline = false }: { children: React.ReactNode; onClick: () => void; outline?: boolean }) {
  return <button className={`button ${outline ? 'button-outline' : 'button-orange'}`} onClick={onClick}>{children}<ArrowRight size={17} /></button>;
}

function PageIntro({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image: string }) {
  return <section className="page-intro" style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 29, 46, .92), rgba(7, 29, 46, .44)), url(${image})` }}><div className="container page-intro-content reveal"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>;
}

function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return <div className={`section-heading reveal ${light ? 'section-heading-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function ServiceCard({ service, navigate }: { service: Service; navigate: (path: string) => void }) {
  return <article className="service-card reveal"><div className="service-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /><span>{service.eyebrow}</span></div><div className="service-card-body"><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" onClick={() => navigate('/services')}>Learn more <ArrowRight size={16} /></button></div></article>;
}

function ServicesGrid({ navigate }: { navigate: (path: string) => void }) {
  return <div className="service-grid">{services.map((service) => <ServiceCard key={service.slug} service={service} navigate={navigate} />)}</div>;
}

function QuoteBanner({ navigate }: { navigate: (path: string) => void }) {
  return <section className="quote-banner"><div className="container quote-banner-inner reveal"><div><span className="eyebrow eyebrow-light">South Florida service</span><h2>Ready to see your property differently?</h2><p>Tell us what needs attention and we’ll help you choose the right next step.</p></div><div className="quote-banner-actions"><ButtonLink onClick={() => navigate('/contact')}>Get a Free Quote</ButtonLink><a className="button button-light" href={PHONE_LINK}><Phone size={17} /> Call {PHONE_DISPLAY}</a></div></div></section>;
}

function FaqSection({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = compact ? faqs.slice(0, 3) : faqs;
  return <section className="faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Questions, answered" title="A cleaner process starts with clarity." description="Here are a few helpful details before you reach out." /><div className="faq-list">{list.map((faq, index) => <div className={`faq-item reveal ${open === index ? 'open' : ''}`} key={faq.question}><button className="faq-question" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{faq.question}</span><ChevronDown size={18} /></button>{open === index && <p className="faq-answer">{faq.answer}</p>}</div>)}</div></div></section>;
}

function HomePage({ navigate }: { navigate: (path: string) => void }) {
  return <>
    <section className="hero" style={{ backgroundImage: "linear-gradient(90deg, rgba(6, 24, 38, .9) 0%, rgba(6, 24, 38, .66) 48%, rgba(6, 24, 38, .16) 100%), url('/pressure-washing.jpg')" }}>
      <div className="hero-watermark">MPC</div><div className="container hero-inner"><div className="hero-copy reveal"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />Professional pressure cleaning in South Florida</span><h1>Bring back the clean.<br /><em>Restore your curb appeal.</em></h1><p>From residential properties and commercial buildings to driveways, sidewalks, patios, and fences, we help restore the fresh appearance of your exterior surfaces.</p><div className="hero-actions"><ButtonLink onClick={() => navigate('/contact')}>Get a Free Quote</ButtonLink><a className="button button-ghost" href={PHONE_LINK}><Phone size={17} /> Call Now — {PHONE_DISPLAY}</a></div><div className="hero-meta"><span><MapPin size={16} /> Serving South Florida</span><span><ShieldCheck size={16} /> Thoughtful surface care</span></div></div></div><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /></section>
    <section className="intro-section"><div className="container intro-grid"><div className="intro-stamp reveal"><img src="/mpc-logo.png" alt="Miami Pressure Cleaning" /><span>South Florida<br />Exterior care</span></div><div className="intro-copy reveal"><span className="eyebrow">A better first impression</span><h2>Professional cleaning for every exterior surface.</h2><p>Keep your property looking its best with a focused, professional approach to exterior cleaning. We make the path from “needs attention” to “looks great” feel simple.</p><ButtonLink onClick={() => navigate('/services')}>Explore our services</ButtonLink></div></div></section>
    <section className="services-section"><div className="container"><SectionHeading eyebrow="What we clean" title="The details make the difference." description="Clear, capable service for the surfaces that shape how your property feels." /><ServicesGrid navigate={navigate} /><div className="center-link reveal"><ButtonLink outline onClick={() => navigate('/services')}>View all services</ButtonLink></div></div></section>
    <BeforeAfter />
    <section className="feature-section"><div className="container feature-grid"><div className="feature-image reveal"><img src="/home-exterior.jpg" alt="Well-maintained tropical South Florida home" loading="lazy" /><div className="image-note"><Droplets size={18} /><span>Exterior care,<br />made simple.</span></div></div><div className="feature-copy reveal"><span className="eyebrow">Why Miami Pressure Cleaning</span><h2>Make your property look its best.</h2><p>Exterior cleaning is about more than removing buildup. It’s about creating a property that feels cared for, welcoming, and ready to enjoy.</p><div className="feature-list"><div><CheckCircle2 /><span><strong>Residential & commercial</strong>Exterior cleaning for homes and business properties.</span></div><div><CheckCircle2 /><span><strong>Multiple cleaning services</strong>Driveways, sidewalks, patios, fences, and more.</span></div><div><CheckCircle2 /><span><strong>Attention to detail</strong>A visibly cleaner exterior with care for the surface.</span></div><div><CheckCircle2 /><span><strong>South Florida service</strong>Serving residential and commercial customers throughout the region.</span></div></div></div></div></section>
    <HowItWorks />
    <section className="service-area"><div className="container area-grid"><div className="area-copy reveal"><span className="eyebrow eyebrow-light">Where we work</span><h2>Professional pressure cleaning across South Florida.</h2><p>Miami Pressure Cleaning serves residential and commercial customers throughout South Florida. Contact us to discuss your property’s cleaning needs and confirm service availability.</p><ButtonLink onClick={() => navigate('/contact')}>Request a Free Quote</ButtonLink></div><MapPanel /></div></section>
    <section className="feedback-section"><div className="container feedback-inner reveal"><div><span className="eyebrow">Customer feedback</span><h2>We’ll let the work speak for itself.</h2><p>Verified customer feedback will appear here as it becomes available. We don’t invent reviews, names, or ratings.</p></div><div className="feedback-card"><div className="stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="currentColor" />)}</div><span>Verified reviews coming soon</span><small>Real experiences. Honest words.</small></div></div></section>
    <FaqSection compact /><QuoteBanner navigate={navigate} />
  </>;
}

function BeforeAfter() {
  const [position, setPosition] = useState(52);
  return <section className="compare-section"><div className="container"><SectionHeading eyebrow="Visual examples" title="See the difference a professional clean makes." description="Surface buildup can change the way an exterior space feels. Compare the two views and imagine what a refreshed finish could do for your property." /><div className="compare-wrap reveal"><div className="compare-image compare-after"><img src="/home-exterior.jpg" alt="Clean tropical home exterior example" /></div><div className="compare-image compare-before" style={{ width: `${position}%` }}><img src="/pressure-washing.jpg" alt="Exterior cleaning process example" /></div><div className="compare-divider" style={{ left: `${position}%` }}><span>↔</span></div><input className="compare-range" type="range" min="4" max="96" value={position} onChange={(event) => setPosition(Number(event.target.value))} aria-label="Compare visual examples" /><div className="compare-label label-left">Cleaning in progress</div><div className="compare-label label-right">Fresh exterior</div></div><p className="disclaimer">Stock photography shown for visual reference; images are not presented as completed customer projects.</p></div></section>;
}

function HowItWorks() {
  const steps = [['01', 'Tell us about your property', 'Contact Miami Pressure Cleaning and describe the surfaces or areas that need cleaning.'], ['02', 'Request your free quote', 'Share details about your property and cleaning requirements to discuss pricing.'], ['03', 'Refresh your exterior', 'Arrange your cleaning service and enjoy a cleaner-looking property.']];
  return <section className="steps-section"><div className="container"><SectionHeading eyebrow="How it works" title="A straightforward path to a fresher exterior." /><div className="steps-grid">{steps.map(([number, title, description]) => <div className="step reveal" key={number}><span className="step-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></div></section>;
}

function MapPanel() {
  return <div className="map-panel reveal"><iframe title="South Florida service area map" loading="lazy" src="https://www.google.com/maps?q=South+Florida&output=embed" /><div className="map-pin"><MapPin size={18} /><span>South Florida, USA</span></div></div>;
}

function AboutPage({ navigate }: { navigate: (path: string) => void }) {
  return <><PageIntro eyebrow="About Miami Pressure Cleaning" title="Keeping South Florida properties looking their best." description="Miami Pressure Cleaning provides residential and commercial exterior cleaning services throughout South Florida." image="/home-exterior.jpg" /><section className="about-story"><div className="container story-grid"><div className="story-copy reveal"><span className="eyebrow">Your exterior cleaning solution</span><h2>Cleaner surroundings change how a property feels.</h2><p>Exterior surfaces are constantly exposed to weather, dirt, moisture, and everyday environmental buildup.</p><p>Over time, driveways, sidewalks, patios, fences, and building exteriors can lose their fresh appearance. Miami Pressure Cleaning offers residential and commercial pressure cleaning services designed to help customers maintain cleaner, more presentable properties.</p><p>Serving South Florida, we’re focused on helping properties look cleaner and more welcoming.</p></div><div className="story-visual reveal"><img src="/patio-cleaning.jpg" alt="Bright outdoor patio surrounded by greenery" loading="lazy" /><div className="story-badge"><Sparkles size={19} /><span>Fresh starts<br />outside</span></div></div></div></section><section className="specialize-section"><div className="container"><SectionHeading eyebrow="What we specialize in" title="Focused services for the spaces you use every day." /><div className="specialize-grid">{[['01', 'Residential exterior cleaning', '/home-exterior.jpg'], ['02', 'Commercial pressure cleaning', '/commercial-exterior.jpg'], ['03', 'Concrete & driveway cleaning', '/driveway-cleaning.jpg'], ['04', 'Patio & fence cleaning', '/fence-cleaning.jpg']].map(([num, title, image]) => <div className="specialize-card reveal" key={num}><img src={image} alt={title} loading="lazy" /><div><span>{num}</span><h3>{title}</h3><ArrowRight size={18} /></div></div>)}</div></div></section><section className="approach-section"><div className="container"><SectionHeading eyebrow="Our approach" title="Professional cleaning starts with understanding your property." /><div className="approach-grid">{[['01', 'Understand your needs', 'Discuss the exterior surfaces and areas that need cleaning.'], ['02', 'Review your project', 'Understand the property’s requirements and discuss a quote.'], ['03', 'Arrange your service', 'Coordinate the cleaning service and refresh your exterior spaces.']].map(([num, title, copy]) => <div className="approach-card reveal" key={num}><span>{num}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></div></section><QuoteBanner navigate={navigate} /><FaqSection /></>;
}

function ServicesPage({ navigate }: { navigate: (path: string) => void }) {
  return <><PageIntro eyebrow="Our services" title="Complete exterior pressure cleaning services." description="From residential properties to commercial spaces, discover professional cleaning solutions for your exterior surfaces." image="/pressure-washing.jpg" /><section className="service-detail-section"><div className="container">{services.map((service, index) => <ServiceDetail key={service.slug} service={service} reverse={index % 2 === 1} navigate={navigate} />)}</div></section><section className="material-note"><div className="container material-note-inner reveal"><ShieldCheck size={24} /><div><h2>Every surface deserves the right approach.</h2><p>We assess the material and surface condition before selecting suitable pressure levels and cleaning methods. Not every surface can safely withstand high-pressure washing.</p></div></div></section><QuoteBanner navigate={navigate} /><FaqSection /></>;
}

function ServiceDetail({ service, reverse, navigate }: { service: Service; reverse: boolean; navigate: (path: string) => void }) {
  return <article className={`service-detail ${reverse ? 'reverse' : ''}`}><div className="service-detail-image reveal"><img src={service.image} alt={`${service.title} example`} loading="lazy" /><span>{service.eyebrow}</span></div><div className="service-detail-copy reveal"><span className="eyebrow">{service.title}</span><h2>{service.title === 'Residential Pressure Cleaning' ? 'A fresher welcome starts at home.' : service.title === 'Commercial Pressure Cleaning' ? 'Keep your business looking ready.' : service.title}</h2><p>{service.description}</p><ul>{service.areas.map((area) => <li key={area}><Check size={16} />{area}</li>)}</ul><ButtonLink onClick={() => navigate('/contact')}>Request {service.title.replace(' Pressure Cleaning', '').replace(' Cleaning', '')} Cleaning</ButtonLink></div></article>;
}

function GalleryPage({ navigate }: { navigate: (path: string) => void }) {
  const [category, setCategory] = useState('All');
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const categories = ['All', 'Residential Cleaning', 'Commercial Cleaning', 'Driveways', 'Sidewalks', 'Patios', 'Fences'];
  const visibleItems = useMemo(() => category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category), [category]);
  return <><PageIntro eyebrow="Our work" title="See the difference a professional clean makes." description="Explore exterior cleaning visuals featuring driveways, sidewalks, patios, fences, and residential and commercial properties." image="/driveway-cleaning.jpg" /><section className="gallery-section"><div className="container"><div className="filter-row reveal">{categories.map((item) => <button className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="gallery-grid">{visibleItems.map((item, index) => <button className={`gallery-item reveal gallery-item-${index % 4}`} key={`${item.title}-${item.category}`} onClick={() => setActiveImage(item.image)}><img src={item.image} alt={item.title} loading="lazy" /><span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><ExternalLink size={17} /></span></button>)}</div><p className="disclaimer gallery-disclaimer">Stock photography shown for visual reference; images are not presented as completed Miami Pressure Cleaning projects.</p></div></section>{activeImage && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActiveImage(null)}><button onClick={() => setActiveImage(null)} aria-label="Close image"><X /></button><img src={activeImage} alt="Expanded gallery example" onClick={(event) => event.stopPropagation()} /></div>}<QuoteBanner navigate={navigate} /></>;
}

function ContactPage() {
  const [formStatus, setFormStatus] = useState('');
  const submitForm = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setFormStatus('Your hosted inquiry form is opening in a new tab. Please complete it there to send your request.'); window.open(FORM_URL, '_blank', 'noopener,noreferrer'); };
  return <><PageIntro eyebrow="Request a free quote" title="Let’s bring back your property’s curb appeal." description="Need your driveway, sidewalk, patio, fence, or commercial property cleaned? Contact Miami Pressure Cleaning today." image="/sidewalk-cleaning.jpg" /><section className="contact-section"><div className="container contact-grid"><div className="contact-details reveal"><SectionHeading eyebrow="Start a conversation" title="Tell us what needs a refresh." description="Share a few details about your property. We’ll use them to help you take the next step." /><div className="contact-cards"><a href={PHONE_LINK}><Phone /><span><small>Phone</small><strong>{PHONE_DISPLAY}</strong></span><ArrowRight size={17} /></a><div><MapPin /><span><small>Location</small><strong>South Florida, USA</strong></span></div><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram /><span><small>Instagram</small><strong>@miami_pressure_cleaning</strong></span><ExternalLink size={17} /></a><a href={FORM_URL} target="_blank" rel="noreferrer"><ExternalLink /><span><small>Existing website / inquiry form</small><strong>Open the Google Form</strong></span><ArrowRight size={17} /></a></div></div><form className="quote-form reveal" onSubmit={submitForm}><div className="form-header"><span className="eyebrow">Free quote request</span><h2>Let’s talk about your property.</h2><p>Required fields are marked with an asterisk.</p></div><div className="form-row"><label>Full Name *<input required name="name" placeholder="Your full name" /></label><label>Phone Number *<input required type="tel" name="phone" placeholder="305.000.0000" /></label></div><div className="form-row"><label>Email Address *<input required type="email" name="email" placeholder="you@example.com" /></label><label>Property Address<input name="address" placeholder="Street address" /></label></div><div className="form-row"><label>City<input name="city" placeholder="City" /></label><label>ZIP Code<input name="zip" inputMode="numeric" placeholder="33101" /></label></div><div className="form-row"><label>Property Type<select name="propertyType" defaultValue=""><option value="" disabled>Select property type</option><option>Residential</option><option>Commercial</option><option>Apartment / Condo</option><option>Other</option></select></label><label>Service Needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug}>{service.title}</option>)}<option>Multiple Services</option><option>Not Sure</option></select></label></div><div className="form-row"><label>Approximate Property Size<input name="size" placeholder="Example: 1,500 sq ft" /></label><label>Surface Material<input name="material" placeholder="Concrete, vinyl, wood" /></label></div><div className="form-row"><label>Preferred Service Date<input type="date" name="date" /></label><label>Preferred Time<select name="time" defaultValue=""><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Flexible</option></select></label></div><label>Areas Requiring Cleaning<textarea name="areas" rows={2} placeholder="Driveway, patio, sidewalk..." /></label><label>Project Description<textarea name="description" rows={4} placeholder="Tell us a little about the project" /></label><div className="form-foot"><button className="button button-orange" type="submit">Get My Free Quote <ArrowRight size={17} /></button><span>By submitting, the hosted inquiry form will open in a new tab.</span></div>{formStatus && <p className="form-status" role="status">{formStatus}</p>}</form></div></section><section className="contact-area"><div className="container area-grid"><div className="area-copy reveal"><span className="eyebrow eyebrow-light">Service area</span><h2>Serving South Florida communities.</h2><p>Contact us to confirm availability at your location. We do not publish an exact street address or unsupported service radius.</p><a className="button button-light" href={PHONE_LINK}><Phone size={17} /> Call {PHONE_DISPLAY}</a></div><MapPanel /></div></section><section className="contact-final"><div className="container reveal"><span className="eyebrow">One clean step forward</span><h2>Let’s get your exterior looking fresh again.</h2><p>Contact Miami Pressure Cleaning today and request your free quote.</p><div><a className="button button-orange" href={PHONE_LINK}><Phone size={17} /> Call {PHONE_DISPLAY}</a><a className="button button-outline" href={FORM_URL} target="_blank" rel="noreferrer">Request a Free Quote <ExternalLink size={17} /></a></div></div></section></>;
}

function PrivacyPage() {
  return <><PageIntro eyebrow="Privacy policy" title="Your information should feel as cared for as your property." description="A simple overview of how quote requests are handled." image="/home-exterior.jpg" /><section className="legal-page"><div className="container legal-copy"><span className="eyebrow">Our approach</span><h2>Privacy Policy</h2><p>Miami Pressure Cleaning respects your privacy. When you contact us, the information you choose to share may be used to respond to your inquiry, discuss your project, and coordinate service availability.</p><h3>Information you provide</h3><p>Information such as your name, phone number, email address, property details, and project notes is only used to communicate about your request.</p><h3>External forms and links</h3><p>Our inquiry form and social media links are hosted by third parties. Their own privacy policies apply when you visit those services.</p><h3>Questions</h3><p>For questions about this policy, call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>.</p></div></section></>;
}

function App() {
  const { route, navigate } = useNavigation();
  useReveal(route);
  useEffect(() => { const titles: Record<Route, string> = { home: 'Miami Pressure Cleaning | South Florida Exterior Cleaning', about: 'About Us | Miami Pressure Cleaning', services: 'Services | Miami Pressure Cleaning', gallery: 'Our Work | Miami Pressure Cleaning', contact: 'Get a Free Quote | Miami Pressure Cleaning', privacy: 'Privacy Policy | Miami Pressure Cleaning' }; document.title = titles[route]; }, [route]);
  return <div className="app-shell"><Loader /><Header route={route} navigate={navigate} /><main>{route === 'home' && <HomePage navigate={navigate} />}{route === 'about' && <AboutPage navigate={navigate} />}{route === 'services' && <ServicesPage navigate={navigate} />}{route === 'gallery' && <GalleryPage navigate={navigate} />}{route === 'contact' && <ContactPage />}{route === 'privacy' && <PrivacyPage />}</main><Footer navigate={navigate} /><BackToTop /></div>;
}

export default App;

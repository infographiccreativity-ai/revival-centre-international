"use client";

import { useEffect, useState } from "react";

const churchPhotos = Array.from({ length: 20 }, (_, i) => `rci-moment-${String(i + 1).padStart(2, "0")}.webp`);
const facebook = "https://www.facebook.com/RevivalCentreInternational";
const youtube = "https://www.youtube.com/results?search_query=Revival+Centre+International";
const email = "revivalcenterinternational2019@gmail.com";
const phone = "062 633 2348";
const address = "163 Nettleton Road, Wilkerville, Johannesburg, South Africa";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=163+Nettleton+Road+Wilkerville+Johannesburg+South+Africa";

function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }

const navItems = [
  ["Home", "#home"], ["About Us", "#about"], ["Leadership", "#leadership"],
  ["Ministries", "#ministries"], ["Sermons", "#sermons"], ["Events", "#events"], ["Contact", "#contact"],
];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="topbar">
      <a href="#home" className="brand" aria-label="Revival Centre International home"><img src="/images/rci-wordmark.jpg" alt="Revival Centre International" /></a>
      <div className="brand-motto">Transforming Lives.<br />Restoring Hope.<br />Advancing the Kingdom.</div>
      <div className="top-actions">
        <a aria-label="YouTube" href={youtube} target="_blank" rel="noreferrer" className="social-icon">▶</a>
        <a aria-label="Facebook" href={facebook} target="_blank" rel="noreferrer" className="social-icon">f</a>
        <a aria-label="Email" href={`mailto:${email}`} className="social-icon">✉</a>
        <a className="give-top" href={`mailto:${email}?subject=Giving%20Enquiry`}>♡ <span>Giving Enquiry</span></a>
      </div>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? "×" : "☰"}</button>
    </div>
    <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
      {navItems.map(([label, href], i) => <a key={href} className={i === 0 ? "active" : ""} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a href={`mailto:${email}?subject=Giving%20Enquiry`} className="nav-give" onClick={() => setOpen(false)}>Give <Arrow /></a>
    </nav>
  </header>;
}

function Pillars() {
  const items = [
    ["▤", "The Word", "Bible-Centred Teaching", "#values"], ["♧", "Fellowship", "A Loving Church Family", "#about"],
    ["♨", "Prayer", "A House of Prayer", "#ministries"], ["✧", "Discipleship", "Grow in Christ", "#ministries"],
    ["◎", "Outreach", "Reaching Our World", "#ministries"],
  ];
  return <section className="pillars" aria-label="Explore our church foundations">{items.map(([icon, title, subtitle, href]) =>
    <a className="pillar" href={href} key={title}><span>{icon}</span><div><strong>{title}</strong><small>{subtitle}</small></div></a>
  )}</section>;
}

function PhotoGallery() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const photos = showAll ? churchPhotos : churchPhotos.slice(0, 8);
  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((v) => v === null ? null : (v + 1) % churchPhotos.length);
      if (event.key === "ArrowLeft") setSelected((v) => v === null ? null : (v - 1 + churchPhotos.length) % churchPhotos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [selected]);
  return <section className="gallery-section" id="gallery">
    <div className="section-heading"><span className="eyebrow">LIFE AT RCI</span><h2>A family growing <em>together.</em></h2><p>Moments of worship, prayer, the Word and fellowship from our church family. Select any photograph to view it.</p></div>
    <div className="photo-grid">{photos.map((photo) => {
      const index = churchPhotos.indexOf(photo);
      return <button type="button" className={`photo-tile tile-${index % 8}`} key={photo} onClick={() => setSelected(index)} aria-label={`View church photograph ${index + 1}`}>
        <img src={`/images/gallery/${photo}`} alt={`Worship, prayer or fellowship at Revival Centre International — photograph ${index + 1}`} loading="lazy" /><span className="photo-zoom">＋</span>
      </button>;
    })}</div>
    <button className="outline-button gallery-more" onClick={() => setShowAll(!showAll)}>{showAll ? "Show fewer photos" : "Explore all church moments"} <Arrow /></button>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Church photo viewer" onClick={() => setSelected(null)}>
      <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photo viewer">×</button>
      <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + churchPhotos.length) % churchPhotos.length); }} aria-label="Previous photo">‹</button>
      <img src={`/images/gallery/${churchPhotos[selected]}`} alt={`Revival Centre International church moment ${selected + 1}`} onClick={(e) => e.stopPropagation()} />
      <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % churchPhotos.length); }} aria-label="Next photo">›</button>
      <span className="lightbox-count">{selected + 1} / {churchPhotos.length}</span>
    </div>}
  </section>;
}

export default function HomePage() {
  return <main id="home">
    <Header />
    <section className="hero" id="leadership">
      <div className="hero-bg" />
      <div className="hero-content"><div className="hero-copy">
        <span className="hero-kicker">WELCOME TO</span><h1>REVIVAL CENTRE<br /><em>INTERNATIONAL</em></h1><div className="orange-rule" />
        <p>A place of Worship, Word, Fellowship<br className="desktop-break" /> and Transformation.</p>
        <div className="hero-buttons"><a className="primary-button" href={youtube} target="_blank" rel="noreferrer">▶ &nbsp; Watch Sermons</a><a className="light-outline-button" href="#visit">▦ &nbsp; Plan Your Visit</a></div>
      </div></div>
      <a className="hero-leadership-link" href="#leadership-details" aria-label="Meet our leadership">Meet our leadership <Arrow /></a>
    </section>
    <Pillars />

    <section className="about-block" id="about">
      <div className="about-photo"><img src="/images/gallery/rci-moment-14.webp" alt="Members of Revival Centre International gathered in worship" /><span className="photo-label">ONE CHURCH. ONE FAMILY.</span></div>
      <div className="about-copy"><span className="eyebrow">ABOUT OUR MINISTRY</span><h2>Transforming lives.<br /><em>Restoring hope.</em></h2><p>Revival Centre International is a Christ-centred ministry committed to seeing lives transformed, hope restored and the Kingdom of God advanced in our communities and beyond.</p><a className="text-button" href="#values">Discover our foundations <Arrow /></a></div>
      <aside className="service-card" id="visit"><h3><span>▦</span> Plan Your Visit</h3><div className="service-detail"><span className="service-icon">♧</span><div><strong>Sundays</strong><p>09:00 AM – Main Service</p></div></div><div className="service-detail"><span className="service-icon">⌖</span><div><strong>Our Location</strong><p>{address}</p></div></div><a href={mapUrl} target="_blank" rel="noreferrer" className="text-button">Get Directions <Arrow /></a></aside>
    </section>

    <section className="leadership-section" id="leadership-details">
      <div className="leadership-photo"><img src="/images/rci-leadership-hero.webp" alt="Apostle Clyde Clarence and Pastor Cresentia Clarence, leadership of Revival Centre International" /></div>
      <div className="leadership-copy"><span className="eyebrow">OUR LEADERSHIP</span><h2>Leading with faith.<br /><em>Serving with purpose.</em></h2><p>Meet the leadership serving Revival Centre International.</p><div className="leader-links"><a href={`mailto:${email}?subject=Leadership%20Enquiry`}><span className="leader-icon">♙</span><span><strong>Apostle Clyde Clarence</strong><small>Leadership · Revival Centre International</small></span><Arrow /></a><a href={`mailto:${email}?subject=Leadership%20Enquiry`}><span className="leader-icon">♙</span><span><strong>Pastor Cresentia Clarence</strong><small>Leadership · Revival Centre International</small></span><Arrow /></a></div></div>
    </section>

    <section className="values-section" id="values"><div className="section-heading compact"><span className="eyebrow">WHAT SHAPES US</span><h2>Our heart. <em>Our foundation.</em></h2><p>These are the foundations that shape our life together as a church.</p></div>
      <div className="values-grid"><article><span>✦</span><h3>Worship</h3><p>Honouring God with hearts, voices and lives surrendered to Him.</p></article><article><span>▤</span><h3>The Word</h3><p>Growing in faith through the truth and teaching of Scripture.</p></article><article><span>♡</span><h3>Fellowship</h3><p>Building meaningful relationships and caring for one another.</p></article><article><span>♨</span><h3>Prayer</h3><p>Seeking God together and depending on Him in every season.</p></article><article><span>✧</span><h3>Discipleship</h3><p>Following Jesus and growing as His disciples.</p></article></div>
    </section>

    <section className="ministries-section" id="ministries"><div className="section-heading"><span className="eyebrow">GET CONNECTED</span><h2>Find your place <em>at RCI.</em></h2><p>Explore the ways we gather, grow and serve together.</p></div><div className="ministry-grid">
      <a href="#values" className="ministry-card"><span>♨</span><h3>Prayer</h3><p>Growing together through prayer and seeking God.</p><b>Explore <Arrow /></b></a>
      <a href="#gallery" className="ministry-card"><span>♫</span><h3>Worship</h3><p>Gathering as a church family to worship together.</p><b>See church life <Arrow /></b></a>
      <a href="#sermons" className="ministry-card"><span>▤</span><h3>The Word</h3><p>Be encouraged and strengthened through biblical teaching.</p><b>Watch messages <Arrow /></b></a>
      <a href="#contact" className="ministry-card"><span>◎</span><h3>Outreach</h3><p>Connect with the church and find out how to get involved.</p><b>Get in touch <Arrow /></b></a>
    </div></section>

    <PhotoGallery />

    <section className="sermon-event-row"><div className="sermon-panel" id="sermons"><span className="eyebrow">GROW IN THE WORD</span><h2>Latest <em>Messages</em></h2><p>Be inspired by messages that build faith and transform lives.</p><a href={youtube} target="_blank" rel="noreferrer" className="sermon-card"><img src="/images/gallery/rci-moment-07.webp" alt="A church leader sharing a message" /><span className="play-button">▶</span><span className="sermon-title"><strong>Messages from Revival Centre International</strong><small>Watch and grow in the Word</small></span></a><a className="text-button" href={youtube} target="_blank" rel="noreferrer">View Sermon Library <Arrow /></a></div>
      <div className="event-panel" id="events"><span className="eyebrow">JOIN US</span><h2>Upcoming <em>Gatherings</em></h2><a href="#visit" className="event-card"><img src="/images/gallery/rci-moment-03.webp" alt="Church family gathered together" /><span className="event-overlay"><span>EVERY SUNDAY</span><strong>Worship Service</strong><small>09:00 AM · All are welcome</small><b>Plan your visit <Arrow /></b></span></a><a href="#visit" className="text-button">Plan Your Visit <Arrow /></a></div>
    </section>

    <section className="cta-band"><div className="cta-shade" /><div className="cta-copy"><span className="eyebrow">YOU BELONG HERE</span><h2>Be part of what God<br />is doing at RCI.</h2><p>Worship &nbsp; | &nbsp; Grow &nbsp; | &nbsp; Serve &nbsp; | &nbsp; Belong</p></div><div className="cta-actions"><a className="primary-button" href={`mailto:${email}?subject=Connect%20with%20RCI`}>♧ &nbsp; Connect With Us</a><a className="light-outline-button" href="#visit">▦ &nbsp; Plan Your Visit</a></div></section>

    <footer className="footer" id="contact"><div className="footer-grid"><div className="footer-brand"><img src="/images/rci-wordmark.jpg" alt="Revival Centre International" /><p>Transforming Lives.<br />Restoring Hope.<br />Advancing the Kingdom.</p></div>
      <div className="footer-column"><h3>QUICK LINKS</h3><a href="#home">Home</a><a href="#about">About Us</a><a href="#leadership-details">Leadership</a><a href="#ministries">Ministries</a><a href="#sermons">Sermons</a><a href="#events">Events</a><a href="#visit">Visit Us</a></div>
      <div className="footer-column"><h3>GET IN TOUCH</h3><p>{address}</p><a href="tel:+27626332348">{phone}</a><a href={`mailto:${email}`}>{email}</a><div className="footer-social"><a aria-label="YouTube" href={youtube} target="_blank" rel="noreferrer">▶</a><a aria-label="Facebook" href={facebook} target="_blank" rel="noreferrer">f</a></div></div>
      <div className="footer-column"><h3>STAY CONNECTED</h3><p>Follow RCI for church updates, messages and ministry news.</p><a className="footer-follow" href={facebook} target="_blank" rel="noreferrer">Follow on Facebook <Arrow /></a></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Revival Centre International. All rights reserved.</span><span>Website designed &amp; developed by <a href="mailto:info.graphiccreativity@gmail.com">Graphic Creativity</a></span></div></footer>
  </main>;
}

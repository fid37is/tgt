import { useEffect, useState } from 'react'
import { Routes, Route, NavLink, Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { getMeta, fullTitle } from './meta.js'
import { services, countries, prices, reviews, discounts, courierNote, faqs, brand, office, feeBy } from './data.js'
import { imgUrl } from './images.js'

const Img = ({ n, alt, cls, w }) => <div className={'ph ' + (cls || '')}><img src={imgUrl(n, w)} alt={alt} loading="lazy" onError={e => e.currentTarget.remove()} /></div>
const Brand = () => <><img className="lg" src={brand.logo} alt=""/>{brand.showName && <span>Travel Groups<br/>and Tours</span>}</>
const Page = ({ children }) => { const { pathname } = useLocation(); useEffect(() => { document.title = fullTitle(pathname); document.querySelector('meta[name=description]')?.setAttribute('content', getMeta(pathname).desc); window.scrollTo(0, 0) }, [pathname]); return children }

function Header() {
  const [open, setOpen] = useState(false); const loc = useLocation()
  useEffect(() => setOpen(false), [loc])
  return <header className="hd"><Link to="/" className="logo" aria-label="Travel Groups and Tours, home"><Brand/></Link>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav className={open ? 'open' : ''}><NavLink to="/services">Services</NavLink><NavLink to="/prices">Prices</NavLink><NavLink to="/countries">Countries</NavLink><NavLink to="/contact">Contact</NavLink>
      <Link className="btn ghost" to="/login">Log in</Link><Link className="btn" to="/register">Register</Link></nav></header>
}

const facts = [['48 hours', 'We aim to send written options within 48 hours of your request.'], ['One team', 'One point of contact for the whole trip.'], ['Fees up front', 'Your written quote shows our fee and the provider costs before you pay anything.']]
const tile = (slug, k) => { const c = countries.find(x => x.slug === slug); return <Link key={slug} to={`/countries/${slug}`} className={'t ' + k}><Img n={`countries/${slug}`} alt={`${c.name} travel`} w={k === 'a' ? 1200 : 700}/><span>{c.name}</span></Link> }
function Home() {
  return <Page>
    <section className="hero"><div><h1>Your trip, handled in every country.</h1>
      <p>One team to plan the tour, book the stay and the flight, hire the car, move your goods and find the tickets.</p>
      <div className="row"><Link className="btn" to="/contact">Plan my trip</Link><Link className="btn ghost" to="/services">See services</Link></div></div>
      <Img n="hero" alt="Clifton beach below the Twelve Apostles mountains in Cape Town" cls="tall" w={1000}/></section>
    <section className="sec facts">{facts.map(([h, t]) => <div key={h}><b className="big small">{h}</b><p>{t}</p></div>)}</section>
    <section className="sec"><h2>What we do for you</h2><div className="grid">
      {services.map((s, i) => <article key={s.id} className="card snip"><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.text}</p><p className="note">{s.note}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(s.title)}`}>Ask about this</Link></article>)}</div></section>
    <section className="sec"><h2>Where we take you</h2><div className="mosaic">{tile('united-kingdom', 'a')}{tile('canada', 'b')}{tile('france', 'c')}{tile('united-states', 'd')}{tile('united-arab-emirates', 'e')}</div>
      <div className="row"><Link className="btn ghost" to="/countries">All countries</Link></div></section>
    <section className="sec split"><div><h2>Group discounts</h2><p className="lead">Travelling with five or more people, booking early, or bundling services? You pay less.</p><Link className="btn" to="/discounts">See discounts</Link></div>
      <div className="duo"><Img n="tours" alt="Tour group listening to a guide by a pond" w={900}/><Img n="liberty" alt="Statue of Liberty in New York" w={600}/></div></section>
    <section className="sec alt"><h2>How car hire works with us</h2><div className="split"><CarHire bare/><ol className="steps one">
      <li><b>You tell us</b> the country, dates and car type.</li><li><b>We compare</b> local providers and confirm terms.</li>
      <li><b>We book</b> on your behalf and send the confirmation.</li><li><b>You collect</b> the keys; we stay reachable.</li></ol></div></section>
    <section className="sec"><h2>More places to go</h2><div className="stag"><Img n="countries/morocco" alt="Koutoubia Mosque minaret in Marrakesh" w={600}/><Img n="countries/south-africa" alt="Cape Town below the mountain" w={600}/><Img n="countries/ghana" alt="Accra from above" w={600}/><Img n="countries/kenya" alt="Nairobi skyline" w={600}/></div>
      <div className="row"><Link className="btn" to="/contact">Plan my trip</Link></div></section>
    <Stories/></Page>
}
function Stories() {
  return <section className="sec"><h2>Happy customers</h2><div className="grid">{reviews.map((r, i) => <blockquote key={i} className="card"><p>“{r.t}”</p><footer>{r.n}, {r.c}</footer></blockquote>)}</div>
    <h2 className="sub">Guided on tour</h2><div className="gal">{["Tour guide explaining history with a book", "Open-top tour bus in Paris", "Group of people gathered on a boat deck", "People riding camels in the desert", "Group of people standing in front of a building", "People walking down a street"].map((a, i) => <Img key={i} n={`gallery-${i + 1}`} alt={a} cls="sq"/>)}</div></section>
}
const Services = () => <Page><section className="sec"><h1>Services</h1>
  <div className="grid">{services.map(s => <article key={s.id} className="card"><Img n={s.img} alt={s.title}/><h3>{s.title}</h3><p>{s.text}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(s.title)}`}>Ask about this</Link></article>)}</div></section></Page>
const Prices = () => <Page><section className="sec"><h1>Prices and discounts</h1><p className="lead">Every trip differs, so we quote per request. Our fee is shown before you pay.</p>
  <div className="grid">{prices.map(p => <article key={p.name} className={'card plan' + (p.hi ? ' dark' : '')}><h3>{p.name}</h3><p className="big">{p.price}</p><small>{p.note}</small><ul>{p.items.map(i => <li key={i}>{i}</li>)}</ul><Link className="btn" to={`/contact?topic=${p.name}`}>Get a quote</Link></article>)}</div>
  <h2 className="sub">What each service costs</h2><div className="rows">{services.map(s => <div key={s.id}><h3>{s.title}</h3><p>{feeBy[s.id]}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(s.title)}`}>Get a quote</Link></div>)}</div>
  <h2 className="sub">Discounts</h2><div className="grid auto">{discounts.map(x => <article key={x.name} className="card"><h3>{x.name}</h3><p className="big small">{x.value}</p><p>{x.text}</p></article>)}</div>
  <p className="lead sub"><Link to="/discounts">See discounts</Link></p></section></Page>

function CarHire({ country, bare }) {
  const t = country ? `Car hire in ${country}, arranged for you` : 'Car hire, arranged for you'
  return <figure className="illus"><svg viewBox="0 0 720 210" role="img" aria-labelledby="chT chD"><title id="chT">{t}</title>
    <desc id="chD">You send your request to Travel Groups and Tours, who compare local car providers and book on your behalf. You then collect the car.</desc>
    <g className="sk"><circle cx="80" cy="70" r="26"/><path d="M42 150c0-22 17-36 38-36s38 14 38 36"/>
      <rect x="270" y="36" width="180" height="76" rx="14"/><path d="M298 72h52M298 92h84"/>
      <path d="M574 108h120l-14-30c-3-6-8-10-15-10h-62c-7 0-13 4-17 9z"/><rect x="562" y="108" width="144" height="26" rx="8"/><circle className="wh" cx="598" cy="138" r="10"/><circle className="wh" cx="670" cy="138" r="10"/>
      <path className="ar" d="M128 74h124m-10-8 10 8-10 8M460 74h92m-10-8 10 8-10 8"/></g>
    <g className="tx"><text x="80" y="192">You</text><text x="360" y="148">Travel Groups</text><text x="360" y="174">and Tours</text><text x="634" y="192">Local provider</text></g>
    <g className="tx mu"><text x="190" y="56">request</text><text x="506" y="56">compare</text></g></svg>
    {!bare && <figcaption>{country ? `Tell us your dates in ${country}. ` : 'Tell us your dates. '}We compare local providers, confirm the terms and book for you. You collect the car.</figcaption>}</figure>
}
const Faq = () => <Page><section className="sec narrow"><h1>Frequently asked questions</h1>
  <div className="faq">{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
  <p className="lead sub">Still have a question? <Link to="/contact">Contact us</Link></p>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }} /></section></Page>
const Discounts = () => <Page><section className="sec"><h1>Discounts</h1><p className="lead">Discounts reduce our service fee or tour price. Ask us to apply them when you request a quote.</p>
  <div className="grid">{discounts.map(x => <article key={x.name} className="card"><h3>{x.name}</h3><p className="big small">{x.value}</p><p>{x.text}</p></article>)}</div>
  <p className="lead sub">Discounts cannot be combined unless we confirm it in your quote. <Link to="/contact?topic=Discount%20request">Request a quote</Link></p></section></Page>
const About = () => <Page><section className="sec narrow"><h1>About us</h1>
  <p className="lead">Travel Groups and Tours plans and books travel for clients in different countries, so you deal with one team instead of many providers.</p>
  <h2 className="sub">How we work</h2><ol className="steps one"><li><b>You tell us</b> where you are going, when, and what you need.</li><li><b>We send options</b> in writing, with our fee shown up front.</li><li><b>We book and confirm</b> every service and send you the documents.</li><li><b>We stay reachable</b> while you travel, and help if plans change.</li></ol>
  <h2 className="sub">What you can expect</h2><ul className="plain"><li>Clear prices before you pay.</li><li>One point of contact for the whole trip.</li><li>Tours, stays, flights, car hire, courier and tickets handled together.</li></ul>
  <div className="row"><Link className="btn" to="/contact">Talk to us</Link></div></section></Page>
const Countries = () => <Page><section className="sec"><h1>Countries</h1><p className="lead">Pick a country to see what we arrange there. Don't see yours? We likely cover it. Ask us.</p>
  <div className="grid">{countries.map(c => <Link key={c.slug} to={`/countries/${c.slug}`} className="card cty"><Img n={`countries/${c.slug}`} alt={`${c.name} travel`}/><h3>{c.name}</h3><p>{c.region}</p></Link>)}</div></section></Page>
const Country = () => { const { slug } = useParams(); const c = countries.find(x => x.slug === slug); if (!c) return <Countries/>
  return <Page><section className="sec"><div className="hero tight"><div><p className="kicker">{c.region}</p><h1>Travel to {c.name}</h1><p>{c.line}</p><div className="row"><Link className="btn" to={`/contact?topic=${encodeURIComponent('Trip to ' + c.name)}`}>Plan a trip to {c.name}</Link></div></div>
    <Img n={`countries/${c.slug}`} alt={`${c.name} landscape`} cls="tall"/></div>
    <h2 className="sub">What we arrange in {c.name}</h2><div className="grid">{services.map(s => <article key={s.id} className="card"><h3>{s.title}</h3><p>{s.text}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(s.title + ' in ' + c.name)}`}>Ask about this</Link></article>)}</div>
    <h2 className="sub">Car hire in {c.name}</h2><CarHire country={c.name}/><p className="lead sub"><Link to="/countries">All countries</Link></p></section></Page> }

function Contact({ mode }) {
  const [sp] = useSearchParams(); const [st, setSt] = useState('idle'); const [err, setErr] = useState('')
  const call = mode === 'login' || mode === 'register'
  const title = call ? (mode === 'login' ? 'Log in' : 'Register') : 'Contact'
  const topic = call ? 'Schedule a call' : (sp.get('topic') || '')
  async function submit(e) {
    e.preventDefault(); setSt('sending'); setErr(''); const d = Object.fromEntries(new FormData(e.target))
    try { const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); const j = await r.json()
      if (!j.ok) throw new Error(j.error); setSt('done') } catch (x) { setErr(x.message || 'Could not send.'); setSt('idle') }
  }
  return <Page><section className="sec"><div className="contact">
    <aside className="info"><Img n="contact" alt="Cable car above the clouds in Cape Town" cls="wide" w={1000}/>
      <h2 className="sub">How to reach us</h2>
      <dl><dt>Email</dt><dd><a href={`mailto:${office.email}`}>{office.email}</a></dd>
        {office.street && <><dt>Address</dt><dd>{office.street}<br/>{office.city}{office.state && `, ${office.state}`}<br/>{office.country}</dd></>}
        {office.zip && <><dt>Zip code</dt><dd>{office.zip}</dd></>}</dl></aside>
    <div className="formcol"><h1>{title}</h1>
    <p className="lead">{call ? 'Accounts are opening soon. For now, send us a message and we will schedule a call.' : 'Tell us where you are going. We reply by email.'}</p>
    {st === 'done' ? <p className="ok" role="status">Message sent. We will reply to your email soon.</p> :
    <form onSubmit={submit}><input type="hidden" name="topic" value={topic}/><input className="hp" name="website" tabIndex="-1" autoComplete="off"/>
      <label>Full name<input name="name" required autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label>
      <label>Phone or WhatsApp<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[+()0-9\s\-]{7,20}" title="Use digits only, with your country code if you are abroad"/></label>
      {call && <label>Best time for a call<input name="when" placeholder="e.g. weekdays after 4pm WAT"/></label>}
      <label>{topic ? `Message (${topic})` : 'Message'}<textarea name="message" rows="5" required/></label>
      {err && <p className="err" role="alert">{err}</p>}<button className="btn" disabled={st === 'sending'}>{st === 'sending' ? 'Sending' : 'Send message'}</button></form>}</div></div></section></Page>
}
export default function App() {
  return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/prices" element={<Prices/>}/>
    <Route path="/countries" element={<Countries/>}/><Route path="/countries/:slug" element={<Country/>}/><Route path="/discounts" element={<Discounts/>}/><Route path="/about" element={<About/>}/><Route path="/faq" element={<Faq/>}/><Route path="/contact" element={<Contact/>}/>
    <Route path="/login" element={<Contact mode="login"/>}/><Route path="/register" element={<Contact mode="register"/>}/><Route path="*" element={<Home/>}/></Routes></main>
    <footer className="ft"><Link to="/" className="logo" aria-label="Travel Groups and Tours, home"><Brand/></Link><p className="fl"><Link to="/about">About</Link> <Link to="/discounts">Discounts</Link> <Link to="/faq">FAQ</Link> <Link to="/contact">Contact</Link></p><p><a href={`mailto:${office.email}`}>{office.email}</a></p></footer></>
}
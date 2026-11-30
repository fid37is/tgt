import { Fragment, useEffect, useState } from 'react'
import { Routes, Route, NavLink, Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { getMeta, fullTitle } from './meta.js'
import { services, countries, prices, reviews, discounts, courierNote, faqs, brand, business, policy, feeBy, compare, bookDirect, coverage } from './data.js'
import { imgUrl } from './images.js'

const Img = ({ n, alt, cls, w }) => <div className={'ph ' + (cls || '')}><img src={imgUrl(n, w)} alt={alt} loading="lazy" onError={e => e.currentTarget.remove()} /></div>
const Brand = () => <><img className="lg" src={brand.logo} alt=""/>{brand.showName && <span>Travel Groups<br/>and Tours</span>}</>
const Page = ({ children }) => { const { pathname } = useLocation(); useEffect(() => { document.title = fullTitle(pathname); document.querySelector('meta[name=description]')?.setAttribute('content', getMeta(pathname).desc); window.scrollTo(0, 0) }, [pathname]); return children }

const addr = () => { const b = business; return [b.street, [[b.city, b.state].filter(Boolean).join(', '), b.zip].filter(Boolean).join(' '), b.country].filter(Boolean) }
const Lines = ({ rows }) => rows.map((l, i) => <span key={i}>{l}{i < rows.length - 1 && <br/>}</span>)
const tel = n => 'tel:' + n.replace(/[^\d+]/g, '')
const wa = n => 'https://wa.me/' + n.replace(/\D/g, '')
function Reach() {
  const b = business, a = addr()
  return <dl className="dl"><dt>Email</dt><dd><a href={`mailto:${b.email}`}>{b.email}</a></dd>
    {b.phone && <><dt>Phone</dt><dd><a href={tel(b.phone)}>{b.phone}</a></dd></>}
    {b.whatsapp && <><dt>WhatsApp</dt><dd><a href={wa(b.whatsapp)}>{b.whatsapp}</a></dd></>}
    {b.hours && <><dt>Support hours</dt><dd>{b.hours}</dd></>}
    <dt>Response time</dt><dd>{b.response}</dd>
    {a.length > 0 && <><dt>Address</dt><dd><Lines rows={a}/></dd></>}</dl>
}
function Details() {
  const b = business
  if (!b.legalName && !b.regNumber && !b.licence && !b.taxId) return null
  const rows = [['Trading name', b.name], ['Registered name', b.legalName], ['Registration number', b.regNumber], ['Registered in', b.regPlace], ['Licence or membership', b.licence], ['Tax number', b.taxId]].filter(r => r[1])
  return <><h2 className="sub">Company details</h2><dl className="dl">{rows.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl></>
}
const PolicyLinks = () => <ul className="plain"><li><Link to="/cancellations">Cancellation and refund policy</Link></li><li><Link to="/terms">Terms and conditions</Link></li><li><Link to="/privacy">Privacy policy</Link></li></ul>

function Header() {
  const [open, setOpen] = useState(false); const loc = useLocation()
  useEffect(() => setOpen(false), [loc])
  return <header className="hd"><div className="in hdin"><Link to="/" className="logo" aria-label="Travel Groups and Tours, home"><Brand/></Link>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav className={open ? 'open' : ''}><NavLink to="/services">Services</NavLink><NavLink to="/prices">Prices</NavLink><NavLink to="/countries">Countries</NavLink><NavLink to="/contact">Contact</NavLink>
      <Link className="btn ghost" to="/login">Log in</Link></nav></div></header>
}

const short = { tours: 'Tours', hotels: 'Hotels', flights: 'Flights', cars: 'Car hire', courier: 'Courier', tickets: 'Tickets' }
const cov = c => services.map(s => { const v = coverage[c.slug]?.[s.id]
  const d = { flights: `Fares to and from ${c.name}`, cars: 'Local providers compared and booked for you', courier: `Parcels and cargo to and from ${c.name}` }[s.id]
  const detail = v && v !== 'ask' ? v : (v === 'ask' ? null : d || null)
  return { id: s.id, title: s.title, short: short[s.id], yes: !!detail, detail: detail || `Ask us about ${s.title.toLowerCase()} in ${c.name}. We will tell you if we can arrange it.` } })
function Why() {
  return <section className="sec alt"><h2>Why book through us</h2>
    <p className="lead">You can book every part of a trip yourself. This is what our fee, shown up front, takes off your hands.</p>
    <div className="cmp"><div className="cmph" aria-hidden="true"><span/><span>Booking it yourself</span><span>With Travel Groups and Tours</span></div>
      {compare.map(([h, a, b]) => <div key={h} className="cmpr"><h3>{h}</h3><p data-l="Booking it yourself">{a}</p><p data-l="With Travel Groups and Tours" className="us">{b}</p></div>)}</div>
    <p className="lead">{bookDirect}</p>
    <div className="row"><Link className="btn" to="/contact">Plan my trip</Link><Link className="btn ghost" to="/cancellations">Cancellation and refund policy</Link></div></section>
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
    <Why/>
    <section className="sec"><h2>Where we take you</h2><div className="mosaic">{tile('united-kingdom', 'a')}{tile('canada', 'b')}{tile('france', 'c')}{tile('united-states', 'd')}{tile('united-arab-emirates', 'e')}</div>
      <div className="row"><Link className="btn ghost" to="/countries">All countries</Link></div></section>
    <section className="sec split"><div><h2>Group discounts</h2><p className="lead">Travelling with five or more people, booking early, or bundling services? You pay less.</p><Link className="btn" to="/discounts">See discounts</Link></div>
      <div className="duo"><Img n="tours" alt="Tour group listening to a guide by a pond" w={900}/><Img n="liberty" alt="Statue of Liberty in New York" w={600}/></div></section>
    <section className="sec alt hire"><div><h2>How car hire works with us</h2>
      <p className="lead">We hire the car for you. We compare local providers, confirm the terms and book on your behalf, then send you the confirmation. You collect the keys at your destination.</p></div>
      <CarHire bare/>
      <ol className="hsteps"><li><span>1</span><h3>You tell us</h3><p>Share the country, dates and car type.</p></li><li><span>2</span><h3>We compare</h3><p>We check local providers and confirm the terms.</p></li>
        <li><span>3</span><h3>We book</h3><p>We book on your behalf and send you the confirmation.</p></li><li><span>4</span><h3>You collect</h3><p>Pick up the keys at your destination. We stay reachable.</p></li></ol>
      <div className="row"><Link className="btn" to="/contact?topic=Car%20hire">Hire a car with us</Link><Link className="btn ghost" to="/faq">Car hire questions</Link></div></section>
    <section className="sec"><h2>More places to go</h2><div className="stag"><Img n="countries/morocco" alt="Koutoubia Mosque minaret in Marrakesh" w={600}/><Img n="countries/south-africa" alt="Cape Town below the mountain" w={600}/><Img n="countries/ghana" alt="Accra from above" w={600}/><Img n="countries/kenya" alt="Nairobi skyline" w={600}/></div>
      <div className="row"><Link className="btn" to="/contact">Plan my trip</Link></div></section>
    <Stories/></Page>
}
function Stories() {
  return <>{reviews.length > 0 && <section className="sec"><h2>What clients say</h2><div className="grid">{reviews.map((r, i) => <blockquote key={i} className="card"><p>“{r.t}”</p><footer>{r.n}, {r.c}</footer></blockquote>)}</div></section>}
    <section className="sec"><h2>Guided on tour</h2><div className="gal">{["Tour guide explaining history with a book", "Open-top tour bus in Paris", "Group of people gathered on a boat deck", "People riding camels in the desert", "Group of people standing in front of a building", "People walking down a street"].map((a, i) => <Img key={i} n={`gallery-${i + 1}`} alt={a} cls="sq"/>)}</div></section></>
}
const Services = () => <Page><section className="sec"><h1>Services</h1>
  <div className="grid">{services.map(s => <article key={s.id} className="card"><Img n={s.img} alt={s.title}/><h3>{s.title}</h3><p>{s.text}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(s.title)}`}>Ask about this</Link></article>)}</div></section></Page>
const Prices = () => <Page><section className="sec"><h1>Prices and discounts</h1><p className="lead">Every trip differs, so we quote per request. Our fee is shown before you pay. Read our <Link to="/cancellations">cancellation and refund policy</Link>.</p>
  <div className="grid">{prices.map(p => <article key={p.name} className={'card plan' + (p.hi ? ' dark' : '')}><h3>{p.name}</h3><p className="big">{p.price}</p><small>{p.note}</small><ul>{p.items.map(i => <li key={i}>{i}</li>)}</ul><Link className="btn" to={`/contact?topic=${p.name}`}>Get a quote</Link></article>)}</div>
  <h2 className="sub">What each service costs</h2><div className="rows">{services.map(s => <div key={s.id}><h3>{s.title}</h3><p>{feeBy[s.id]}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(s.title)}`}>Get a quote</Link></div>)}</div>
  <h2 className="sub">Discounts</h2><div className="grid auto">{discounts.map(x => <article key={x.name} className="card"><h3>{x.name}</h3><p className="big small">{x.value}</p><p>{x.text}</p></article>)}</div>
  <p className="lead sub"><Link to="/discounts">See discounts</Link></p></section></Page>

function CarHire({ country, bare }) {
  const t = country ? `Car hire in ${country}, arranged for you` : 'Car hire, arranged for you'
  const d = 'You send your request to Travel Groups and Tours, who compare local car providers and book on your behalf. We send you the confirmation and you collect the car.'
  return <figure className="illus">
    <svg className="wide" viewBox="0 0 1000 352" role="img" aria-labelledby="chT chD"><title id="chT">{t}</title><desc id="chD">{d}</desc>
      <g className="sk">
        <circle cx="100" cy="72" r="38"/><path d="M32 168c0-40 30-62 68-62s68 22 68 62"/>
        <rect x="355" y="38" width="230" height="124" rx="22"/><path d="M391 88h104M391 118h158"/>
        <g className="car" transform="translate(880 100) scale(1.55) translate(-634 -103)"><path d="M574 108h120l-14-30c-3-6-8-10-15-10h-62c-7 0-13 4-17 9z"/><rect x="562" y="108" width="144" height="26" rx="8"/><circle className="wh" cx="598" cy="138" r="10"/><circle className="wh" cx="670" cy="138" r="10"/></g>
        <path className="ar" d="M196 100h146m-14-10 14 10-14 10M600 100h138m-14-10 14 10-14 10"/>
        <path className="ar dash" d="M470 262V292H160V248M60 234V330H880V248"/>
        <path className="ar" d="M151 250l9-12 9 12M871 250l9-12 9 12"/>
      </g>
      <g className="tx"><text x="100" y="212">You</text><text x="470" y="212">Travel Groups</text><text x="470" y="244">and Tours</text><text x="880" y="212">Local provider</text></g>
      <g className="tx mu"><text x="269" y="80">request</text><text x="669" y="80">compare</text><text x="315" y="282">confirmation</text><text x="670" y="320">you collect the keys</text></g></svg>
    <svg className="tall" viewBox="0 0 360 484" role="img" aria-label={t + '. ' + d}>
      <g className="sk">
        <circle cx="180" cy="36" r="22"/><path d="M140 100c0-26 18-40 40-40s40 14 40 40"/>
        <rect x="95" y="196" width="170" height="64" rx="16"/><path d="M121 218h64M121 238h110"/>
        <g className="car" transform="translate(180 396) scale(1.1) translate(-634 -103)"><path d="M574 108h120l-14-30c-3-6-8-10-15-10h-62c-7 0-13 4-17 9z"/><rect x="562" y="108" width="144" height="26" rx="8"/><circle className="wh" cx="598" cy="138" r="10"/><circle className="wh" cx="670" cy="138" r="10"/></g>
        <path className="ar" d="M180 142v44m-8-12 8 12 8-12M180 304v38m-8-12 8 12 8-12"/>
      </g>
      <g className="tx"><text x="180" y="128">You</text><text x="180" y="290">Travel Groups and Tours</text><text x="180" y="472">Local provider</text></g>
      <g className="tx mu lt"><text x="198" y="170">request</text><text x="198" y="330">compare</text></g></svg>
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
  <h2 className="sub">Contact and support</h2><Reach/><Details/>
  <h2 className="sub">Our policies</h2><PolicyLinks/>
  <div className="row"><Link className="btn" to="/contact">Talk to us</Link></div></section></Page>
const Countries = () => <Page><section className="sec"><h1>Countries</h1><p className="lead">Pick a country to see exactly what we arrange there. Don't see yours? Ask us and we will tell you what we can arrange.</p>
  <div className="grid">{countries.map(c => <Link key={c.slug} to={`/countries/${c.slug}`} className="card cty"><Img n={`countries/${c.slug}`} alt={`${c.name} travel`}/><h3>{c.name}</h3><p>{c.region}</p><p className="mini">{cov(c).filter(x => x.yes).map(x => x.short).join(' · ')}</p></Link>)}</div>
  <h2 className="sub">Services by country</h2><p className="lead">A tick means we arrange it there. “On request” means ask us first and we will say if we can.</p>
  <div className="tbl"><table><thead><tr><th scope="col">Country</th>{services.map(s => <th key={s.id} scope="col">{short[s.id]}</th>)}</tr></thead>
    <tbody>{countries.map(c => <tr key={c.slug}><th scope="row"><Link to={`/countries/${c.slug}`}>{c.name}</Link></th>{cov(c).map(x => <td key={x.id}>{x.yes ? <><span aria-hidden="true">✓</span><span className="sr">We arrange this</span></> : <span className="ask">On request</span>}</td>)}</tr>)}</tbody></table></div></section></Page>
const Country = () => { const { slug } = useParams(); const c = countries.find(x => x.slug === slug); if (!c) return <Countries/>
  return <Page><section className="sec"><div className="hero tight"><div><p className="kicker">{c.region}</p><h1>Travel to {c.name}</h1><p>{c.line}</p><div className="row"><Link className="btn" to={`/contact?topic=${encodeURIComponent('Trip to ' + c.name)}`}>Plan a trip to {c.name}</Link></div></div>
    <Img n={`countries/${c.slug}`} alt={`${c.name} landscape`} cls="tall"/></div>
    <h2 className="sub">What we arrange in {c.name}</h2><p className="lead">“We arrange this” means we book it for you in {c.name}. “On request” means ask us first and we will say if we can.</p>
    <div className="grid">{cov(c).map(x => <article key={x.id} className="card cv"><div className="cvh"><h3>{x.title}</h3><span className={'tag' + (x.yes ? ' yes' : '')}>{x.yes ? 'We arrange this' : 'On request'}</span></div><p>{x.detail}</p><Link className="lnk" to={`/contact?topic=${encodeURIComponent(x.title + ' in ' + c.name)}`}>Ask about this</Link></article>)}</div>
    <h2 className="sub">Car hire in {c.name}</h2><CarHire country={c.name}/><p className="lead sub"><Link to="/countries">All countries</Link></p></section></Page> }

const Login = () => <Page><section className="sec narrow"><h1>Log in</h1>
  <p className="lead">Online accounts are not open yet, so there is nothing to sign in to today. You do not need an account to book with us.</p>
  <div className="stack"><Link className="btn" to="/contact">Plan my trip</Link><Link className="btn ghost" to="/contact?topic=Existing%20booking">Ask about an existing booking</Link></div>
  <p className="switch">Don't have an account with us yet? <Link to="/register">Register</Link></p></section></Page>

function Contact({ mode }) {
  const [sp] = useSearchParams(); const [st, setSt] = useState('idle'); const [err, setErr] = useState('')
  const reg = mode === 'register'
  const topic = reg ? 'Account waitlist' : (sp.get('topic') || '')
  async function submit(e) {
    e.preventDefault(); setSt('sending'); setErr(''); const d = Object.fromEntries(new FormData(e.target))
    try { const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); const j = await r.json()
      if (!j.ok) throw new Error(j.error); setSt('done') } catch (x) { setErr(x.message || 'Could not send.'); setSt('idle') }
  }
  return <Page><section className="sec"><div className="contact">
    <aside className="info"><Img n="contact" alt="Cable car above the clouds in Cape Town" cls="wide" w={1000}/>
      <h2 className="sub">How to reach us</h2><Reach/>
      <p className="fine">Before you book, read our <Link to="/cancellations">cancellation and refund policy</Link>.</p></aside>
    <div className="formcol"><h1>{reg ? 'Register' : 'Contact'}</h1>
    <p className="lead">{reg ? 'Online accounts are not open yet. Leave your details and we will email you the day they open. You do not need an account to book, so you can plan a trip with us now.' : 'Tell us where you are going. We reply by email.'}</p>
    {st === 'done' ? <div className="ok" role="status"><p>{reg ? 'You are on the list. We will email you when accounts open.' : 'Message sent. We will reply to your email soon.'}</p>
      {reg ? <div className="stack"><Link className="btn" to="/contact">Plan my trip</Link></div> : <p className="fine">{business.response}</p>}</div> :
    <form onSubmit={submit}><input type="hidden" name="topic" value={topic}/><input className="hp" name="website" tabIndex="-1" autoComplete="off"/>
      <label>Full name<input name="name" required autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label>
      <label>Phone or WhatsApp<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[+()0-9\s\-]{7,20}" title="Use digits only, with your country code if you are abroad"/></label>
      <label>{topic ? `Message (${topic})` : 'Message'}<textarea name="message" rows="5" required defaultValue={reg ? 'Please email me when client accounts open.' : undefined}/></label>
      {err && <p className="err" role="alert">{err}</p>}<button className="btn" disabled={st === 'sending'}>{st === 'sending' ? 'Sending' : reg ? 'Register' : 'Send message'}</button>
      <p className="fine">We use your details only to reply to you. See our <Link to="/privacy">privacy policy</Link>.</p></form>}</div></div></section></Page>
}

const updated = 'November 30, 2026'
const Legal = ({ title, children }) => <Page><section className="sec legal"><h1>{title}</h1><p className="muted">Last updated: {updated}</p>{children}</section></Page>
const rules = [
  ['Flights', 'The airline’s fare rules decide. Many fares are non-refundable or carry a change fee, while some allow free changes or a refund of unused taxes.', 'We show the fare rules, and any change or refund charge, in your quote before you pay.'],
  ['Hotels', 'The rate type decides. Flexible rates can be cancelled free until a deadline. Non-refundable rates cannot.', 'We show the rate type and the cancellation deadline in your quote.'],
  ['Car hire', 'The provider’s terms decide, including any free-cancellation window, deposit and no-show charge.', 'We confirm those terms with the provider before we book.'],
  ['Group and private tours', 'The tour operator’s schedule of charges decides. Charges usually rise as the departure date gets closer.', 'We give you the schedule of charges in writing before you confirm.'],
  ['Courier and goods hauling', 'Before collection, a shipment can usually be cancelled. After collection, carrier and customs charges may apply, and items stopped by customs may not be refundable.', 'We tell you the position for your route before you book.'],
  ['Cinema and concert tickets', 'Tickets are usually final sale. If the organiser cancels an event, the organiser’s or seller’s refund rules apply.', 'We tell you before you pay if a ticket is non-refundable.']]
const Cancellations = () => <Legal title="Cancellation and refund policy">
  <div className="card"><h2>In short</h2><ul className="tight"><li>Each provider’s rules decide whether a booking can be changed or refunded.</li><li>We show those rules, and our fee, in your written quote before you pay.</li><li>We act on a change or cancellation only after you confirm it in writing.</li><li>Tell us as early as you can, because provider deadlines are strict.</li></ul></div>
  <h2>Our service fee</h2>
  <p>{policy.feeRule || 'Your written quote states whether our service fee is refundable if you cancel, and what we keep for work already done. You see this before you pay.'}</p>
  <h2>What applies to each service</h2>
  {rules.map(([h, a, b]) => <div key={h} className="pol"><h3>{h}</h3><p><b>What usually applies:</b> {a}</p><p><b>What we do:</b> {b}</p></div>)}
  <h2>How to ask for a change or refund</h2>
  <ol className="plain"><li>Email <a href={`mailto:${business.email}`}>{business.email}</a> with your booking reference and what you want to change.</li><li>We check the provider’s terms and reply in writing with your options and any charges.</li><li>You confirm the option you want in writing, and we then act.</li><li>Any refund is paid back by the method the provider uses, once the provider has released it to us.</li></ol>
  <h2>If a provider cancels or changes your booking</h2>
  <p>We tell you as soon as we know, and we help you claim a refund or choose an alternative. Your rights depend on the provider’s terms and the law that applies to the booking.</p>
  <h2>No-shows and missed connections</h2>
  <p>If you do not use a booking, or miss it because of a delay on your side, providers usually do not refund it. We will tell you if a provider makes an exception.</p>
  <h2>Questions or complaints</h2>
  <p>Email <a href={`mailto:${business.email}`}>{business.email}</a> and we will respond in writing. See also our <Link to="/terms">terms and conditions</Link>.</p>
</Legal>
const Terms = () => <Legal title="Terms and conditions">
  <p>These terms apply when you use the {business.name} website or ask us to arrange travel for you. By using the site or asking for a quote, you agree to them.</p>
  <h2>1. Who we are and what we do</h2>
  <p>{business.legalName || business.name}{business.regNumber && `, registration number ${business.regNumber},`} (“we”, “us”) plans and books tours, hotels, flights, car hire, courier and goods hauling, and event tickets for clients. We act on your behalf and book with independent providers such as airlines, hotels, car hire companies, tour operators, couriers and ticket sellers. Your contract for each service is with that provider, on its terms.</p>
  <h2>2. Quotes, fees and prices</h2>
  <p>Every trip differs, so we quote per request. Your written quote shows our service fee and the provider costs before you confirm or pay anything. Fees and discounts shown on this website are guides. The written quote is what applies. Provider prices and availability can change until a booking is confirmed.</p>
  <h2>3. Bookings and payment</h2>
  <p>A booking is confirmed only when we send you written confirmation. Payment is due as set out in your quote. We may ask you to pay provider costs before we book.</p>
  <h2>4. Changes and cancellations</h2>
  <p>Our <Link to="/cancellations">cancellation and refund policy</Link> forms part of these terms. It explains how changes and refunds work for each service.</p>
  <h2>5. Your responsibilities</h2>
  <ul><li>Give us accurate information, including names exactly as shown on travel documents.</li><li>Check passport validity, visa, health and entry requirements for every country on your route. We can point you to official sources, but the responsibility is yours.</li><li>Consider travel insurance for your trip.</li></ul>
  <h2>6. Car hire</h2>
  <p>We compare local providers, confirm terms and make the booking for you. You collect the car at your destination, and the rental agreement is between you and the provider, including licence, deposit, insurance and fuel rules.</p>
  <h2>7. Courier and goods hauling</h2>
  <p>Tell us exactly what you are sending. Some items are restricted or prohibited by customs or carriers, and we may refuse or return items that are not allowed. Courier and goods hauling are priced per route and weight.</p>
  <h2>8. Event tickets</h2>
  <p>Tickets are subject to availability. Organisers can change, move or cancel events, and refunds follow the organiser’s or seller’s rules.</p>
  <h2>9. Our responsibility</h2>
  <p>We take care in choosing providers and arranging your booking. To the extent the law allows, we are not responsible for the acts or failures of independent providers, or for events outside our control such as weather, strikes, border closures or schedule changes. Nothing in these terms limits any liability that the law does not allow us to limit.</p>
  <h2>10. Using this website</h2>
  <p>The information on this site is general and may change. Do not misuse the site, try to break it, or send us false or unlawful content. Site text and design belong to us. Some photographs are supplied by third parties under their own licences.</p>
  {business.country && <><h2>11. Governing law</h2><p>These terms are governed by the laws of {business.country}, unless the law where you live gives you the right to bring a claim elsewhere.</p></>}
  <h2>{business.country ? '12' : '11'}. Changes and contact</h2>
  <p>We may update these terms, and the date above shows the latest version. Questions? Email <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
</Legal>
const Privacy = () => <Legal title="Privacy policy">
  <p>This policy explains what personal information {business.name} collects through this website, why, and the choices you have.</p>
  <h2>1. What we collect</h2>
  <p>When you use the Contact or Register form, we receive what you type in: your full name, email address, phone or WhatsApp number, your message and the topic you chose. If you go ahead with a booking, we separately ask for the traveller details the provider requires.</p>
  <h2>2. How we use it</h2>
  <ul><li>To reply to you, send quotes and schedule calls.</li><li>To book and manage the services you ask for.</li><li>To keep records and meet legal obligations.</li></ul>
  <p>We do not sell your personal information.</p>
  <h2>3. Who sees it</h2>
  <p>Form messages are sent by email to our mailbox, which is hosted by Zoho Mail. The website is hosted on Vercel. When you book, we share the details needed with the providers involved, such as airlines, hotels, car hire companies and couriers, because they cannot complete your booking without them. We may also disclose information where the law requires it.</p>
  <h2>4. Third-party content</h2>
  <p>Fonts load from Google Fonts and many photographs load from Unsplash. When a page loads, those services receive your IP address and browser details, as with any website that uses them.</p>
  <h2>5. Cookies and local storage</h2>
  <p>We do not use advertising or analytics cookies. This site works as an installable web app, so your browser stores site files to load faster and work offline. If we add analytics later, we will update this page.</p>
  <h2>6. International transfers</h2>
  <p>We work with clients and providers in different countries, so your information may be handled outside the country where you live.</p>
  <h2>7. Keeping your information</h2>
  <p>We keep enquiries and booking records for as long as we need them to deal with your request, answer questions afterwards and meet legal or accounting requirements, then delete them.</p>
  <h2>8. Your choices</h2>
  <p>Depending on where you live, you may have the right to ask for a copy of your information, to have it corrected or deleted, or to object to how we use it. Email us and we will respond.</p>
  <h2>9. Children</h2>
  <p>Our services are for adults. We do not knowingly collect information from children.</p>
  <h2>10. Changes and contact</h2>
  <p>We may update this policy, and the date above shows the latest version. To ask a question or make a request, email <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
</Legal>

const year = new Date().getFullYear()
function Footer() {
  const b = business, a = addr(), reg = [b.legalName, b.regNumber && `Registration no. ${b.regNumber}`, b.regPlace].filter(Boolean).join(' · ')
  return <footer className="ft"><div className="in">
    <div className="ftg">
      <div className="fb"><Link to="/" className="logo" aria-label="Travel Groups and Tours, home"><Brand/></Link>
        <p>One team for your tours, stays, flights, car hire, courier and tickets abroad.</p></div>
      <div><p className="fh">Explore</p><ul><li><Link to="/services">Services</Link></li><li><Link to="/prices">Prices</Link></li><li><Link to="/discounts">Discounts</Link></li><li><Link to="/countries">Countries</Link></li></ul></div>
      <div><p className="fh">Company</p><ul><li><Link to="/about">About us</Link></li><li><Link to="/faq">FAQ</Link></li><li><Link to="/contact">Contact</Link></li></ul></div>
      <div><p className="fh">Get in touch</p>{a.length > 0 && <address><Lines rows={a}/></address>}
        <ul><li><a href={`mailto:${b.email}`}>{b.email}</a></li>{b.phone && <li><a href={tel(b.phone)}>{b.phone}</a></li>}{b.whatsapp && <li><a href={wa(b.whatsapp)}>WhatsApp {b.whatsapp}</a></li>}{b.hours && <li>{b.hours}</li>}</ul></div>
    </div>
    <div className="fbar"><div><p>© {year} {b.legalName || b.name}. All rights reserved.</p>{reg && <p className="reg">{reg}</p>}</div>
      <p className="fl"><Link to="/terms">Terms and conditions</Link><Link to="/privacy">Privacy policy</Link><Link to="/cancellations">Cancellation and refund policy</Link></p></div>
  </div></footer>
}
export default function App() {
  return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/prices" element={<Prices/>}/>
    <Route path="/countries" element={<Countries/>}/><Route path="/countries/:slug" element={<Country/>}/><Route path="/discounts" element={<Discounts/>}/><Route path="/about" element={<About/>}/><Route path="/faq" element={<Faq/>}/><Route path="/terms" element={<Terms/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="/cancellations" element={<Cancellations/>}/><Route path="/contact" element={<Contact/>}/>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Contact mode="register"/>}/><Route path="*" element={<Home/>}/></Routes></main>
    <Footer/></>
}
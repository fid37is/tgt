import { countries } from './data.js'
const base = {
  '/': { title: 'Travel Groups and Tours | Tours, Hotels, Flights, Car Hire Worldwide', desc: 'We organise tours, book hotels and flights, arrange car hire, move goods and get tickets for clients in any country.' },
  '/services': { title: 'Services', desc: 'Tours, hotels, flights, car hire, courier and tickets for clients across countries.' },
  '/prices': { title: 'Prices and discounts', desc: 'Transparent service fees and group discounts for tours, stays, flights and car hire.' },
  '/discounts': { title: 'Discounts', desc: 'Group, early booking, bundle and returning client discounts on our tours and service fees.' },
  '/faq': { title: 'Frequently asked questions', desc: 'Answers about car hire, fees, discounts, courier, tickets and bookings with Travel Groups and Tours.' },
  '/cancellations': { title: 'Cancellation and refund policy', desc: 'How changes, cancellations and refunds work for flights, hotels, car hire, tours, courier and tickets booked through Travel Groups and Tours.' },
  '/terms': { title: 'Terms and conditions', desc: 'The terms that apply when you use the Travel Groups and Tours website or book travel through us.' },
  '/privacy': { title: 'Privacy policy', desc: 'What personal information Travel Groups and Tours collects, why we collect it, and how to contact us about it.' },
  '/about': { title: 'About us', desc: 'How Travel Groups and Tours plans and books travel for clients across countries.' },
  '/countries': { title: 'Countries we serve', desc: 'Where we organise tours, hotels, flights, car hire and courier.' },
  '/contact': { title: 'Contact', desc: 'Contact Travel Groups and Tours to plan a trip or request a quote.' },
  '/login': { title: 'Log in', desc: 'Client accounts at Travel Groups and Tours are not open yet. You can still plan a trip with us.', noindex: true },
  '/register': { title: 'Register', desc: 'Register your interest in a Travel Groups and Tours client account.', noindex: true }
}
export const routes = [...Object.keys(base), ...countries.map(c => '/countries/' + c.slug)]
export function getMeta(path) {
  const p = path.replace(/\/$/, '') || '/'
  const c = p.startsWith('/countries/') && countries.find(x => '/countries/' + x.slug === p)
  if (c) return { title: `Travel to ${c.name}`, desc: `Tours, hotels, flights, car hire, courier and tickets in ${c.name}. ${c.line}` }
  return base[p] || base['/']
}
export const fullTitle = (p) => { const m = getMeta(p); return m.title.includes('|') ? m.title : `${m.title} | Travel Groups and Tours` }
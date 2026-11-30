import { countries } from './data.js'
const base = {
  '/': { title: 'Travel Groups and Tours | Tours, Hotels, Flights, Car Hire Worldwide', desc: 'We organise tours, book hotels and flights, arrange car hire, move goods and get tickets for clients in any country.' },
  '/services': { title: 'Services', desc: 'Tours, hotels, flights, car hire, courier and tickets for clients across countries.' },
  '/prices': { title: 'Prices and discounts', desc: 'Transparent service fees and group discounts for tours, stays, flights and car hire.' },
  '/discounts': { title: 'Discounts', desc: 'Group, early booking, bundle and returning client discounts on our tours and service fees.' },
  '/faq': { title: 'Frequently asked questions', desc: 'Answers about car hire, fees, discounts, courier, tickets and bookings with Travel Groups and Tours.' },
  '/about': { title: 'About us', desc: 'How Travel Groups and Tours plans and books travel for clients across countries.' },
  '/countries': { title: 'Countries we serve', desc: 'Where we organise tours, hotels, flights, car hire and courier.' },
  '/contact': { title: 'Contact', desc: 'Contact Travel Groups and Tours to plan a trip or request a quote.' },
  '/login': { title: 'Log in', desc: 'Schedule a call with Travel Groups and Tours.', noindex: true },
  '/register': { title: 'Register', desc: 'Schedule a call with Travel Groups and Tours.', noindex: true }
}
export const routes = [...Object.keys(base), ...countries.map(c => '/countries/' + c.slug)]
export function getMeta(path) {
  const p = path.replace(/\/$/, '') || '/'
  const c = p.startsWith('/countries/') && countries.find(x => '/countries/' + x.slug === p)
  if (c) return { title: `Travel to ${c.name}`, desc: `Tours, hotels, flights, car hire, courier and tickets in ${c.name}. ${c.line}` }
  return base[p] || base['/']
}
export const fullTitle = (p) => { const m = getMeta(p); return m.title.includes('|') ? m.title : `${m.title} | Travel Groups and Tours` }
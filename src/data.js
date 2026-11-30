export const services = [
 { id:'tours', title:'Group and private tours', img:'tours', text:'Guided itineraries built around your dates, group size and pace, with local guides on the ground.', note:'Group and early-booking discounts are available.' },
 { id:'hotels', title:'Hotel booking', img:'hotels', text:'Stays booked in any country, matched to your budget, location and travel dates.', note:'We book in the countries on our Countries page and can often arrange others.' },
 { id:'flights', title:'Flight booking', img:'flights', text:'Fares compared and tickets issued for single trips, multi-city routes and group travel.', note:'Once booked, we send you the documents.' },
 { id:'cars', title:'Car hire', img:'cars', text:'We hire the car for you: we compare local providers, confirm terms and hand you the booking.', note:'You collect the car at your destination.' },
 { id:'courier', title:'Goods hauling and courier', img:'courier', text:'We collect, move and deliver parcels and cargo between countries on your behalf.', note:'Some items are restricted by customs, so tell us what you are sending.' },
 { id:'tickets', title:'Cinema and concert tickets', img:'tickets', text:'Seats secured for shows, premieres and concerts in the city you are visiting.', note:'For events in the city you are visiting, subject to availability.' }]
export const countries = [
 { slug:'united-states', name:'United States', region:'North America', line:'City trips, business travel and national park tours.' },
 { slug:'canada', name:'Canada', region:'North America', line:'Toronto and Vancouver stays and Rocky Mountain tours.' },
 { slug:'united-kingdom', name:'United Kingdom', region:'Europe', line:'London stays, theatre and concert tickets, and city breaks.' },
 { slug:'france', name:'France', region:'Europe', line:'Paris stays, Riviera holidays and group tours.' },
 { slug:'turkey', name:'Turkey', region:'Europe and Asia', line:'Istanbul stays and Cappadocia tours.' },
 { slug:'united-arab-emirates', name:'United Arab Emirates', region:'Middle East', line:'Dubai and Abu Dhabi stays, events, and easy flight connections.' },
 { slug:'egypt', name:'Egypt', region:'North Africa', line:'Cairo and Giza tours, Nile cruises and Red Sea breaks.' },
 { slug:'morocco', name:'Morocco', region:'North Africa', line:'Marrakech and Fes city tours and Sahara desert trips.' },
 { slug:'south-africa', name:'South Africa', region:'Southern Africa', line:'Cape Town and Johannesburg stays, wine routes and safari trips.' },
 { slug:'kenya', name:'Kenya', region:'East Africa', line:'Safari tours, Nairobi stays and coastal holidays.' },
 { slug:'ghana', name:'Ghana', region:'West Africa', line:'Accra city breaks, coastal heritage trips and festival travel.' },
 { slug:'nigeria', name:'Nigeria', region:'West Africa', line:'Business trips to Lagos, leisure in Calabar and beyond, and music and film events.' }]
// SAMPLE VALUES: replace fees and discounts with your real terms before launch.
export const prices = [
 { name:'Planning', price:'From 5%', note:'Service fee on single bookings', items:['One hotel, flight, car hire or ticket booking','Written options within 48 hours','Fee shown before you pay'] },
 { name:'Journey', price:'From 7%', note:'Service fee on the full trip', items:['Tour, hotel, flights and car in one plan','A named coordinator for your trip','Support while you travel'], hi:true },
 { name:'Group', price:'From 6%', note:'Service fee for five or more travellers', items:['Group discount on tours and stays','One invoice, one point of contact','Shared itinerary for every traveller'] }]
export const courierNote = 'Courier and goods hauling are priced per route and weight. Send us the details for a quote.'
export const discounts = [
 { name:'Group discount', value:'5% to 10% off our fee', text:'5% off for 5 to 9 travellers, 10% off for 10 or more.' },
 { name:'Early booking', value:'5% off tours', text:'Book a tour at least 60 days before departure.' },
 { name:'Bundle', value:'5% off our fee', text:'Book three or more services in one trip, such as flights, hotel and car hire.' },
 { name:'Returning client', value:'3% off our fee', text:'Applies from your second trip with us.' }]
// Real client reviews only. Add entries like { n:'Ada O.', c:'Lagos', t:'What the client said.' }.
// The "What clients say" section appears on the home page only once this list has entries.
export const reviews = []

// Business details. Anything left empty ('') is simply not shown on the site, so fill in only what is true and verifiable.
export const business = {
  name: 'Travel Groups and Tours',
  legalName: '',      // registered company name, if different from the trading name
  regNumber: '',      // company registration number
  regPlace: '',       // where it is registered, e.g. 'Registered in Nigeria'
  licence: '',        // travel licence, IATA or trade-association membership, if you hold one
  taxId: '',          // tax / VAT number, if you want it shown
  email: 'eileen@travelgroups.tours',
  phone: '',          // e.g. '+234 800 000 0000'
  whatsapp: '',       // e.g. '+234 800 000 0000'
  hours: '',          // e.g. 'Mon to Fri, 9am to 5pm WAT'
  response: 'We aim to send written options within 48 hours of your request.',
  street: '', city: '', state: '', zip: '', country: ''
}
// Optional: one clear sentence on your service fee if a client cancels, shown on the cancellation policy page.
export const policy = { feeRule: '' }
export const faqs = [
 { q:'Do you hire the car, or do I?', a:'We arrange it on your behalf. We compare local providers, confirm the terms, make the booking and send you the confirmation. You collect the car at your destination.' },
 { q:'When do I see your fee?', a:'Your written quote shows our fee and the provider costs before you confirm or pay anything.' },
 { q:'How soon will I get options?', a:'We aim to send written options within 48 hours of your request.' },
 { q:'Can you book hotels and flights in any country?', a:'We book in the countries listed on our Countries page and can often arrange others. Ask us about your destination.' },
 { q:'Do you move goods between countries?', a:'Yes. We collect, ship and deliver parcels and cargo. Pricing depends on route and weight, and some items are restricted by customs, so tell us what you are sending.' },
 { q:'Can you get cinema and concert tickets?', a:'Yes, for events in the city you are visiting, subject to availability.' },
 { q:'Do you offer discounts?', a:'Yes: group, early booking, bundle and returning client discounts. See the Discounts page for the terms.' },
 { q:'What is your cancellation and refund policy?', a:'What can be changed or refunded depends on each provider’s terms. We show those terms in your written quote before you pay, and we explain your options whenever you need a change. The full details are on our Cancellation and refund policy page.' },
 { q:'What if my plans change?', a:'Tell us as soon as you can. We check the provider’s terms, tell you in writing what can be changed or refunded and what it costs, and act only after you confirm.' },
 { q:'How do I reach support?', a:'Use the Contact page or email us. We aim to send written options within 48 hours of your request, and we stay reachable while you travel.' },
 { q:'Do I need an account to book?', a:'No. Online accounts are not open yet, and you do not need one. Send your trip details on the Contact page and we reply by email with written options. To hear when accounts open, use the Register page.' }]
export const brand = { logo:'/logo-on-light.svg', showName:true }
export const feeBy = {
  tours: 'From 7% on the full trip (Journey), or from 6% for five or more travellers (Group).',
  hotels: 'Service fee from 5% on a single booking (Planning).',
  flights: 'Service fee from 5% on a single booking (Planning).',
  cars: 'Service fee from 5% on a single booking (Planning). Provider costs are shown in your written quote.',
  courier: courierNote,
  tickets: 'Service fee from 5% on a single booking (Planning), subject to availability.' }

// Why book through us: [topic, booking it yourself, booking with us]
export const compare = [
  ['Finding options', 'You search each airline, hotel and car company yourself and compare tab by tab.', 'We compare providers for you and send written options within 48 hours.'],
  ['Who you deal with', 'A different support line for every booking.', 'One point of contact for the whole trip.'],
  ['What it costs', 'Fees and extras can appear at different steps.', 'Our fee and the provider costs are in one written quote before you pay.'],
  ['More than one service', 'Separate bookings with separate rules and deadlines.', 'Tour, stay, flights, car hire, courier and tickets planned together. Bundles can lower our fee.'],
  ['More than one country', 'You learn each country’s providers and rules yourself.', 'We compare local providers in the countries we cover.'],
  ['When plans change', 'You contact each provider and rebook each part.', 'We check each provider’s terms, explain your options in writing and handle the change once you confirm.'],
  ['While you travel', 'You wait on hold with whoever holds the booking.', 'We stay reachable and help if plans change.']]
export const bookDirect = 'Booking one flight or hotel you already know? Booking direct is usually simpler. We add the most when a trip has several parts, several countries or a group, when the destination is new to you, or when you want one team answering for the whole trip.'

// Services we arrange in each destination. A text value means we arrange it there (the text is the detail shown).
// 'ask' means on request. Flights, car hire and courier are shown as available everywhere unless you override them here.
// These were drafted from the country descriptions above, so check each line against what you really offer.
export const coverage = {
  'united-states': { tours:'National park tours', hotels:'City trips and business stays', tickets:'ask' },
  'canada': { tours:'Rocky Mountain tours', hotels:'Toronto and Vancouver', tickets:'ask' },
  'united-kingdom': { tours:'ask', hotels:'London stays and city breaks', tickets:'Theatre and concert tickets' },
  'france': { tours:'Group tours', hotels:'Paris and the Riviera', tickets:'ask' },
  'turkey': { tours:'Cappadocia tours', hotels:'Istanbul', tickets:'ask' },
  'united-arab-emirates': { tours:'ask', hotels:'Dubai and Abu Dhabi', tickets:'Events', flights:'Easy flight connections' },
  'egypt': { tours:'Cairo and Giza tours, Nile cruises', hotels:'Red Sea breaks', tickets:'ask' },
  'morocco': { tours:'Marrakech and Fes city tours, Sahara trips', hotels:'ask', tickets:'ask' },
  'south-africa': { tours:'Wine routes and safari trips', hotels:'Cape Town and Johannesburg', tickets:'ask' },
  'kenya': { tours:'Safari tours and coastal holidays', hotels:'Nairobi', tickets:'ask' },
  'ghana': { tours:'Coastal heritage trips', hotels:'Accra city breaks', tickets:'Festival travel' },
  'nigeria': { tours:'Leisure trips in Calabar and beyond', hotels:'Lagos business stays and Calabar', tickets:'Music and film events' }
}

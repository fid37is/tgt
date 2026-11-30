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
export const reviews = [
 { n:'Customer name', c:'Lagos', t:'Replace with a real client review before launch.' },
 { n:'Customer name', c:'Accra', t:'Replace with a real client review before launch.' },
 { n:'Customer name', c:'Nairobi', t:'Replace with a real client review before launch.' }]
export const faqs = [
 { q:'Do you hire the car, or do I?', a:'We arrange it on your behalf. We compare local providers, confirm the terms, make the booking and send you the confirmation. You collect the car at your destination.' },
 { q:'When do I see your fee?', a:'Your written quote shows our fee and the provider costs before you confirm or pay anything.' },
 { q:'How soon will I get options?', a:'We aim to send written options within 48 hours of your request.' },
 { q:'Can you book hotels and flights in any country?', a:'We book in the countries listed on our Countries page and can often arrange others. Ask us about your destination.' },
 { q:'Do you move goods between countries?', a:'Yes. We collect, ship and deliver parcels and cargo. Pricing depends on route and weight, and some items are restricted by customs, so tell us what you are sending.' },
 { q:'Can you get cinema and concert tickets?', a:'Yes, for events in the city you are visiting, subject to availability.' },
 { q:'Do you offer discounts?', a:'Yes: group, early booking, bundle and returning client discounts. See the Discounts page for the terms.' },
 { q:'What if my plans change?', a:'Tell us as soon as you can. What can be changed or refunded depends on each provider’s terms, and we will explain your options.' },
 { q:'Can I create an account?', a:'Accounts are opening soon. For now, use the Register or Log in page to send us a message and schedule a call.' }]
export const brand = { logo:'/icon.svg', showName:true }
export const office = { email:'eileen@travelgroups.tours', street:'00 Street Name', city:'City', state:'State / Region', zip:'000000', country:'Country' }
export const feeBy = {
  tours: 'From 7% on the full trip (Journey), or from 6% for five or more travellers (Group).',
  hotels: 'Service fee from 5% on a single booking (Planning).',
  flights: 'Service fee from 5% on a single booking (Planning).',
  cars: 'Service fee from 5% on a single booking (Planning). Provider costs are shown in your written quote.',
  courier: courierNote,
  tickets: 'Service fee from 5% on a single booking (Planning), subject to availability.' }
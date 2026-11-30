// Free Unsplash photos (Unsplash License). Keys match the names used by <Img n="..."/>.
// Anything not listed here falls back to /img/<name>.jpg in public/img.
const ids = {
  hero: '1576485375217-d6a95e34d043',
  contact: '1591205024850-d3420e30469e',
  liberty: '1780295469930-199e3f0a2cd9',
  tours: '1766415007432-80738e830722',
  hotels: '1611892440504-42a792e24d32',
  flights: '1436491865332-7a61a109cc05',
  cars: '1533473359331-0135ef1b58bf',
  courier: '1773126378915-793b5c48fb38',
  tickets: '1459749411175-04bf5292ceea',
  'gallery-1': '1777523743673-fe2577163ede',
  'gallery-2': '1776625723470-711a3543a71d',
  'gallery-3': '1776200817241-0d5cfee56e61',
  'gallery-4': '1627240330670-2a18ff1f6b82',
  'gallery-5': '1663530286715-47697d344cdb',
  'gallery-6': '1600714480856-dc99b28892eb',
  'countries/united-states': '1576542260349-626bf55262a8',
  'countries/canada': '1558818061-547b1114aa6a',
  'countries/united-kingdom': '1768420640161-6c3de9dd71b4',
  'countries/france': '1500153556700-4c8db53996c3',
  'countries/turkey': '1642341185205-8e538ad2994c',
  'countries/united-arab-emirates': '1496568816309-51d7c20e3b21',
  'countries/egypt': '1523510808004-1c4b59b5db2d',
  'countries/morocco': '1597212618440-806262de4f6b',
  'countries/south-africa': '1580060839134-75a5edca2e99',
  'countries/kenya': '1611348524140-53c9a25263d6',
  'countries/ghana': '1718766304636-cb9309953a55',
  'countries/nigeria': '1572727850654-f50a7ead20df'
}
export const imgUrl = (n, w = 900) => ids[n] ? `https://images.unsplash.com/photo-${ids[n]}?auto=format&fit=crop&q=70&w=${w}` : `/img/${n}.jpg`
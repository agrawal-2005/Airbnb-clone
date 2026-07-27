const images = import.meta.glob('../../images/similar/*.{jpg,jpeg,png}', {
  import: 'default',
  eager: true,
})
const IMAGE_URLS = Object.keys(images).sort().map((k) => images[k])

export const MORE_STAYS = [
  { title: 'Beautiful Studio with a view to die for', price: '₹23,600', rating: '4.91' },
  { title: 'NAQAB - 1bhk with private pool', price: '₹42,218', rating: '4.95' },
  { title: 'Greentique Luxury Flat with plunge pool, Calangute', price: '₹44,506', rating: '4.94' },
  { title: 'The Tropical Studio | 5 mins to Beach', price: '₹22,824', rating: '4.96' },
  { title: 'Luxury Casa Bella 1BHK with plunge pool, Calangute', price: '₹39,942', rating: '4.95' },
  { title: 'Kanso by Earthen Window | Jacuzzi | Terrace | Pool', price: '₹45,648', rating: '5.0' },
  { title: 'Luxury Apt | Private Pool | 6 Mins from Beach', price: '₹48,786', rating: '4.93' },
  { title: 'Serendipity Cottage - Calm Stay in Calangute-Baga.', price: '₹22,824', rating: '4.92' },
].map((l, i) => ({ ...l, src: IMAGE_URLS.length ? IMAGE_URLS[i % IMAGE_URLS.length] : null }))

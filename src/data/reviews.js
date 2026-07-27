// Review avatar images
import rev1 from '../../images/avatars/rev1.jpeg'
import rev2 from '../../images/avatars/rev2.jpeg'
import rev3 from '../../images/avatars/rev3.jpeg'
import rev4 from '../../images/avatars/rev4.jpeg'

export const OVERALL_BARS = [
  { star: 5, pct: 95 },
  { star: 4, pct: 5 },
  { star: 3, pct: 0 },
  { star: 2, pct: 0 },
  { star: 1, pct: 0 },
]

export const CATEGORY_RATING_DATA = [
  { label: 'Cleanliness', value: '5.0' },
  { label: 'Accuracy', value: '5.0' },
  { label: 'Check-in', value: '5.0' },
  { label: 'Communication', value: '5.0' },
  { label: 'Location', value: '4.8' },
  { label: 'Value', value: '4.8' },
]

export const REVIEW_TAGS = [
  { label: 'Comfort', count: 6, chip: 'comfort' },
  { label: 'Accuracy', count: 5, chip: 'accuracy' },
  { label: 'Hot tub', count: 5, chip: 'hot-tub' },
  { label: 'Condition', count: 4, chip: 'condition' },
  { label: 'Hospitality', count: 8, chip: 'hospitality' },
  { label: 'Cleanliness', count: 4, chip: 'cleanliness' },
  { label: 'Amenities', count: 2, chip: 'amenities' },
  { label: 'Decor', count: 2, chip: 'decor' },
  { label: 'Indoor spaces', count: 2, chip: 'indoor-spaces' },
  { label: 'Location', count: 2, chip: 'location' },
]

export const REVIEWS = [
  {
    name: 'Amit',
    tenure: '2 months on Airbnb',
    date: '1 week ago',
    initial: 'A',
    bg: 'rgb(247, 237, 226)',
    color: 'rgb(193, 133, 42)',
    text: 'Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.',
  },
  {
    name: 'Aheesh',
    tenure: '3 years on Airbnb',
    date: '2 weeks ago',
    img: rev1,
    truncate: true,
    text: 'We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.',
  },
  {
    name: 'Samiksha',
    tenure: '8 months on Airbnb',
    date: 'May 2026',
    img: rev2,
    text: 'the host nitish was really great help',
  },
  {
    name: 'Vedant',
    tenure: '4 years on Airbnb',
    date: 'May 2026',
    initial: 'V',
    bg: 'rgb(239, 234, 247)',
    color: 'rgb(139, 111, 196)',
    truncate: true,
    text: 'We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine. The highlight of our stay was definitely the jacuzzi. It was clean, well-kept, and the perfect place to relax after a day of exploring Goa. It added a luxurious touch to our vacation and made our experience even more memorable. The property was exactly as described, well-equipped, and offered a peaceful atmosphere. We would highly recommend this place to anyone looking for a comfortable, clean, and relaxing stay in Goa. Looking forward to visiting again!',
  },
  {
    name: 'Vaibhav S',
    tenure: '3 years on Airbnb',
    date: 'May 2026',
    img: rev3,
    text: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
  },
  {
    name: 'Mohd',
    tenure: '5 years on Airbnb',
    date: 'May 2026',
    img: rev4,
    text: 'Great place. Exactly as described in the listing.',
  },
]

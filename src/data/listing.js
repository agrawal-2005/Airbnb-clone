/*
  Local listing data. No backend — this file is the single data source.
  Only add fields that are backed by design-spec.md or the ./reference/ screenshots.
  Do not invent copy, amenity names, or room categories.
*/

// Hero photo assets — real listing photos sorted into images/<category>/ and
// imported statically so Vite fingerprints and bundles them.
import livingRoomLarge from '../../images/living-room/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg'
import livingRoom2 from '../../images/living-room/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg'
import fullBathroom from '../../images/full-bathroom/9be71047-fc52-438a-9270-75cb470f6752.jpeg'
import bedroom from '../../images/bedroom/67c61c6f-6260-4809-9510-0360e58a345d.jpeg'
import exterior from '../../images/exterior/5b856fde-a393-41bf-b373-c9d02e64221f.jpeg'

// Co-host avatar assets.
import co1 from '../../images/avatars/co1.jpg'
import co2 from '../../images/avatars/co2.jpg'
import co3 from '../../images/avatars/co3.jpg'
import rev5 from '../../images/avatars/rev5.jpeg'
import coRev1 from '../../images/avatars/rev1.jpeg'
import coRev2 from '../../images/avatars/rev2.jpeg'

// Body assets (provided files).
import hostAvatar from '../../images/avatars/host.jpeg'
import discountTag from '../../images/ui/discount.svg'
import livingRoomSleep from '../../images/living-room-2/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg'

// Photo gallery categories, in order (design-spec.md → "Content structure").
export const PHOTO_CATEGORIES = [
  'Living room',
  'Living room 2',
  'Full kitchen',
  'Bedroom',
  'Full bathroom',
  'Gym',
  'Exterior',
  'Pool',
  'Additional photos',
]

// Amenity groups shown in the "Show all 50 amenities" modal
// (design-spec.md → "Amenities section"). Alphabetical order matching reference.
export const AMENITY_GROUPS = [
  'Bathroom',
  'Bedroom and laundry',
  'Entertainment',
  'Family',
  'Heating and cooling',
  'Home safety',
  'Internet and office',
  'Kitchen and dining',
  'Location features',
  'Outdoor',
  'Parking and facilities',
  'Services',
]

// Per-category items for the amenities modal. Every item transcribed from the
// reference screenshots. `unavailable: true` items render strikethrough + muted.
export const AMENITY_MODAL_ITEMS = {
  'Bathroom': [
    { label: 'Hairdryer', icon: 'hairdryer' },
    { label: 'Cleaning products', icon: 'cleaningProducts' },
    { label: 'Shampoo', icon: 'shampoo' },
    { label: 'Hot water', icon: 'hotWater' },
    { label: 'Shower gel', icon: 'showerGel' },
  ],
  'Bedroom and laundry': [
    { label: 'Washing machine', icon: 'washingMachine' },
    { label: 'Hangers', icon: 'hangers' },
    { label: 'Bed linen', icon: 'bedLinen' },
    { label: 'Room-darkening blinds', icon: 'blinds' },
    { label: 'Iron', icon: 'iron' },
    { label: 'Clothes storage', icon: 'clothesStorage' },
    { label: 'Cot', icon: 'cot' },
  ],
  'Entertainment': [
    { label: 'TV', icon: 'tv' },
  ],
  'Family': [
    { label: 'Cot', icon: 'cot' },
  ],
  'Heating and cooling': [
    { label: 'Air conditioning', icon: 'snowflake' },
    { label: 'Ceiling fan', icon: 'ceilingFan' },
  ],
  'Home safety': [
    { label: 'Exterior security cameras on property', icon: 'cameras' },
    { label: 'Carbon monoxide alarm', icon: 'coAlarm', unavailable: true },
    { label: 'Smoke alarm', icon: 'smokeAlarm', unavailable: true },
  ],
  'Internet and office': [
    { label: 'Wifi', icon: 'wifi' },
    { label: 'Dedicated workspace', icon: 'workspace' },
  ],
  'Kitchen and dining': [
    { label: 'Kitchen', icon: 'kitchen' },
    { label: 'Fridge', icon: 'fridge' },
    { label: 'Freezer', icon: 'freezer' },
    { label: 'Microwave', icon: 'microwave' },
    { label: 'Cooking basics', icon: 'cookingBasics' },
    { label: 'Crockery and cutlery', icon: 'crockery' },
    { label: 'Kettle', icon: 'kettle' },
    { label: 'Coffee', icon: 'coffee' },
    { label: 'Wine glasses', icon: 'wineGlasses' },
    { label: 'Toaster', icon: 'toaster' },
    { label: 'Blender', icon: 'blender' },
    { label: 'Cooker', icon: 'cooker' },
  ],
  'Location features': [
    { label: 'Private entrance', icon: 'privateEntrance' },
  ],
  'Outdoor': [
    { label: 'Patio or balcony', icon: 'patio' },
    { label: 'Outdoor dining area', icon: 'outdoorDining' },
  ],
  'Parking and facilities': [
    { label: 'Free parking on premises', icon: 'parking' },
    { label: 'Pool', icon: 'pool' },
    { label: 'Hot tub', icon: 'hotTub' },
    { label: 'Gym', icon: 'gym' },
  ],
  'Services': [
    { label: 'Pets allowed', icon: 'pets' },
    { label: 'Cleaning available during stay', icon: 'cleaningService' },
    { label: 'Long-term stays allowed', icon: 'longTermStay' },
    { label: 'Self check-in', icon: 'selfCheckin' },
  ],
}

// "What this place offers" preview list (design-spec.md → "Amenities section").
// `unavailable: true` items render strikethrough/muted (Carbon monoxide alarm,
// Smoke alarm) — everything else is a normal offered amenity.
export const AMENITIES_PREVIEW = [
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'wifi', label: 'Wifi' },
  { key: 'workspace', label: 'Dedicated workspace' },
  { key: 'parking', label: 'Free parking on premises' },
  { key: 'pool', label: 'Pool' },
  { key: 'hotTub', label: 'Hot tub' },
  { key: 'pets', label: 'Pets allowed' },
  { key: 'cameras', label: 'Exterior security cameras on property' },
  { key: 'coAlarm', label: 'Carbon monoxide alarm', unavailable: true },
  { key: 'smokeAlarm', label: 'Smoke alarm', unavailable: true },
]

// Hero photo gallery: 1 large image (left) + 4 thumbnails (2x2, right).
// Order matches the screenshot arrangement: large-left, then thumbnails
// top-left, top-right, bottom-left, bottom-right.
export const heroImages = [
  { category: 'Living room', src: livingRoomLarge },
  { category: 'Living room 2', src: livingRoom2 },
  { category: 'Full bathroom', src: fullBathroom },
  { category: 'Bedroom', src: bedroom },
  { category: 'Exterior', src: exterior },
]

// The listing object. Fields are backed by the reference screenshot + spec.
// `subtitle` and `guestSummary` are visible below the hero — kept here for later
// sections, but the summary row itself is out of scope for the header/hero build.
export const listing = {
  title: 'Romantic Jacuzzi 1BHK Candolim | Mirashya UG10',
  subtitle: 'Entire serviced apartment in Candolim, India',
  guestSummary: '3 guests · 1 bedroom · 1 bed · 1 bathroom',
  heroImages,
  photoCategories: PHOTO_CATEGORIES,
  amenityGroups: AMENITY_GROUPS,
  amenitiesPreview: AMENITIES_PREVIEW,

  // --- Body content (transcribed from reference/listing-page-body.png) ---
  rating: '4.95',
  reviewsCount: 19,
  guestFavouriteTagline: 'One of the most loved homes on Airbnb, according to guests',
  host: {
    name: 'Mirashya Homes',
    tenure: '2 years hosting',
    avatar: hostAvatar,
  },
  highlights: [
    {
      key: 'outdoor',
      title: 'Outdoor entertainment',
      subtitle: 'The pool and alfresco dining are great for summer trips.',
    },
    {
      key: 'cool',
      title: 'Designed for staying cool',
      subtitle: 'Beat the heat with the A/C and ceiling fan.',
    },
    {
      key: 'checkin',
      title: 'Self check-in',
      subtitle: 'You can check in with the building staff.',
    },
  ],
  // "Where you'll sleep" cards (reference/listing-page-body.png). Images are NOT
  // clickable and NOT animated — deliberate contrast with the hero grid.
  sleepingArrangements: [
    { title: 'Bedroom', detail: '1 double bed', src: bedroom },
    { title: 'Living room', detail: '1 sofa', src: livingRoomSleep },
  ],
  // Full description from the reference (revealed by the expanded "Show more" state).
  description:
    "🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this " +
    "cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect " +
    "unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish " +
    "interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and " +
    "nightlife 🍸, it's ideal for couples seeking romance, relaxation, and a touch of " +
    "luxury in North Goa. ❤️🌴",
  translationNote: 'Some info has been automatically translated.',
  price: {
    total: '₹28,499',
    nights: 5,
    checkIn: '10/18/2026',
    checkOut: '10/23/2026',
    guests: '2 guests',
    freeCancellationDate: '17 October',
  },
  // Calendar section (static, no date-picking logic — design-spec.md's Behavior
  // spec: "Calendar — static image/layout"). Selected range + struck-through
  // unavailable dates transcribed directly from the reference screenshot.
  stay: {
    heading: '5 nights in Candolim',
    dateRangeLabel: '18 Oct 2026 - 23 Oct 2026',
    // JS Date month index (0 = January).
    calendarMonths: [
      { year: 2026, month: 9 }, // October 2026
      { year: 2026, month: 10 }, // November 2026
    ],
    selectedStart: { year: 2026, month: 9, day: 18 },
    selectedEnd: { year: 2026, month: 9, day: 23 },
    unavailableDates: [
      { year: 2026, month: 10, day: 18 },
      { year: 2026, month: 10, day: 19 },
      { year: 2026, month: 10, day: 20 },
      { year: 2026, month: 10, day: 21 },
      { year: 2026, month: 10, day: 22 },
      { year: 2026, month: 10, day: 23 },
      { year: 2026, month: 10, day: 24 },
      { year: 2026, month: 10, day: 29 },
      { year: 2026, month: 10, day: 30 },
    ],
  },
  discount: {
    icon: discountTag,
    text: 'Get 10% off your next stay.',
    terms: 'Terms apply',
  },
}

export const CO_HOSTS = [
  { name: 'Sharath', img: co1 },
  { name: 'Aman Dev Pahwa', img: co2 },
  { name: 'Maria Karen Priyanka', img: co3 },
  { name: 'Simran', img: rev5 },
  { name: 'Pallavi', img: coRev1 },
  { name: 'Sanyukta', img: coRev2 },
  { name: 'Shruti', initial: 'S', bg: '#fde7ef', color: '#d4356e' },
  { name: 'Amisha', initial: 'A', bg: '#e7f0fd', color: '#3a6ecc' },
]

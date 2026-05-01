/** Mock sacred venues for Anusandhan flow — replace with API */
export const ANUSANDHAN_VENUES = [
  {
    id: 'v1',
    /** Dev / API: venue-linked address for POST bookings */
    addressId: 99001,
    name: 'Shri Ganesh Mandir',
    address: 'Main Market, Near City Gate, Mumbai',
    distanceKm: 1.2,
    rating: 4.8,
    description:
      'A peaceful mandir known for traditional Vedic rituals. The premises are maintained with care for devotees’ comfort and spiritual focus.',
    facilities: [
      { label: 'Changing rooms' },
      { label: 'Seating area' },
      { label: 'Clean water' },
      { label: 'Parking space' },
    ],
  },
  {
    id: 'v2',
    addressId: 99002,
    name: 'Hanuman Temple',
    address: 'Sector 12, Andheri West, Mumbai',
    distanceKm: 3.4,
    rating: 4.6,
    description:
      'Well-connected temple with spacious hall for group poojas and experienced priests.',
    facilities: [
      { label: 'Changing rooms' },
      { label: 'Seating area' },
      { label: 'Parking space' },
      { label: 'Prasad counter' },
    ],
  },
];

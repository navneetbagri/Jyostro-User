import Assets from '../Utils/Assets';

/**
 * Pooja catalog — list + detail fields for Service Details screen.
 */
export const POOJA_SERVICES = [
  {
    id: 's1',
    title: 'Dukan Office Puja',
    hindiTitle: 'दुकान/ऑफिस पूजा',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '2–3 hrs',
    description:
      'Performed to invite prosperity and remove obstacles for your shop or office. A qualified pandit conducts rituals per Vedic tradition with full sankalp and havan.',
    includes: [
      'Kalash sthapana & sankalp',
      'Ganesh & Lakshmi invocation',
      'Havan with sacred mantras',
      'Aarti & prasad',
    ],
    ritualOverview: [
      {
        title: 'Ganesh Sthapana',
        description: 'Lord Ganesh ki sthapana se pooja ka shubh aarambh hota hai.',
      },
      {
        title: 'Kalash Sthapan',
        description: 'Kalash sthapana se shubh urja aur samriddhi ka aamantran.',
      },
      {
        title: 'Lakshmi Pooja',
        description: 'Maa Lakshmi ki pooja se vyapar mein unnati aur safalta.',
      },
      {
        title: 'Aarti & Prasad',
        description: 'Pooja ke ant mein aarti aur prasad vitran kiya jata hai.',
      },
    ],
  },
  {
    id: 's2',
    title: 'Vahan Puja',
    hindiTitle: 'वाहन पूजा',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '1–2 hrs',
    description:
      'Bless your vehicle for safety and auspicious journeys—ideal for new purchases or before long trips.',
    includes: [
      'Vehicle cleansing ritual',
      'Ganesh & planetary prayers',
      'Camphor aarti',
      'Blessings for safe travel',
    ],
    ritualOverview: [
      {
        title: 'Vahan Shuddhi',
        description: 'Naye ya purane vahan ki shuddhi aur raksha sankalp.',
      },
      {
        title: 'Kalash Poojan',
        description: 'Kalash poojan dwara shubh urja ka aamantran.',
      },
      {
        title: 'Mantra Jaap',
        description: 'Surakshit yatra ke liye vishesh mantra jaap.',
      },
      {
        title: 'Aarti',
        description: 'Pooja samapan par deep aarti aur ashirwad.',
      },
    ],
  },
  {
    id: 's3',
    title: 'Grah Shanti',
    hindiTitle: 'ग्रह शांति पूजन',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '3–4 hrs',
    description:
      'Pacify planetary influences and harmonize energies at home or workplace through guided rituals.',
    includes: [
      'Horoscope-based sankalp',
      'Navagraha stotra & offerings',
      'Havan',
      'Remedy guidance',
    ],
    ritualOverview: [
      {
        title: 'Sankalp',
        description: 'Janma kundli anusar grah shanti ka sankalp.',
      },
      {
        title: 'Navgraha Poojan',
        description: 'Navgraha devataon ka vidhi-purvak poojan.',
      },
      {
        title: 'Havan',
        description: 'Graha dosh nivaran ke liye havan samagri ahuti.',
      },
      {
        title: 'Aashirwad',
        description: 'Shanti path aur samriddhi ke liye ashirwad.',
      },
    ],
  },
  {
    id: 's4',
    title: 'Grah Puja',
    hindiTitle: 'गृह पूजन',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '2 hrs',
    description:
      'Housewarming blessing to purify space and welcome positive energy for your family.',
    includes: [
      'Vastu entry rituals',
      'Ganesh & Lakshmi pooja',
      'Family havan participation',
    ],
    ritualOverview: [
      {
        title: 'Dwar Poojan',
        description: 'Grih pravesh se pehle dwar aur vastu shanti poojan.',
      },
      {
        title: 'Ganesh Vandana',
        description: 'Vighna nivaran ke liye ganesh vandana.',
      },
      {
        title: 'Havan',
        description: 'Parivar ke sath havan aur mangal paath.',
      },
      {
        title: 'Aarti',
        description: 'Pooja samapan aur grih sukh-samriddhi ashirwad.',
      },
    ],
  },
  {
    id: 's5',
    title: 'Lakshmi Puja',
    hindiTitle: 'लक्ष्मी पूजन',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '2 hrs',
    description:
      'Invoke Goddess Lakshmi for wealth, stability, and auspicious beginnings.',
    includes: [
      'Kalash & Lakshmi sthapana',
      'Shodashopachara puja',
      'Aarti & prasad',
    ],
    ritualOverview: [
      {
        title: 'Lakshmi Sthapana',
        description: 'Maa Lakshmi ki sthapana aur avahan.',
      },
      {
        title: 'Ganesh Poojan',
        description: 'Shubh aarambh ke liye pratham ganesh poojan.',
      },
      {
        title: 'Mantra Jaap',
        description: 'Lakshmi mantron ka uchcharan aur jaap.',
      },
      {
        title: 'Aarti',
        description: 'Deep aarti aur prasad vitran.',
      },
    ],
  },
  {
    id: 's6',
    title: 'Nav Durga Puja',
    hindiTitle: 'नव दुर्गा पूजा',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '2–3 hrs',
    description:
      'Celebrate the nine forms of Durga with devotion and traditional steps.',
    includes: [
      'Nav Durga avatars',
      'Chandi path excerpts',
      'Havan & aarti',
    ],
    ritualOverview: [
      {
        title: 'Durga Avahan',
        description: 'Nav roopon ka avahan aur poojan.',
      },
      {
        title: 'Path',
        description: 'Chandi path ke chayanit shlok paath.',
      },
      {
        title: 'Havan',
        description: 'Shakti prapti aur raksha ke liye havan.',
      },
      {
        title: 'Aarti',
        description: 'Maa Durga ki maha aarti aur ashirwad.',
      },
    ],
  },
  {
    id: 's7',
    title: 'Grah Shanti',
    hindiTitle: 'ग्रह शांति पूजन',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '3–4 hrs',
    description:
      'Pacify planetary influences and harmonize energies at home or workplace.',
    includes: [
      'Horoscope-based sankalp',
      'Navagraha offerings',
      'Havan',
    ],
    ritualOverview: [
      {
        title: 'Sankalp',
        description: 'Janma kundli anusar grah shanti sankalp.',
      },
      {
        title: 'Poojan',
        description: 'Navagraha poojan dwara dosh nivaran.',
      },
      {
        title: 'Havan',
        description: 'Mantron ke sath havan vidhi.',
      },
      {
        title: 'Aarti',
        description: 'Samapan aarti aur mangal ashirwad.',
      },
    ],
  },
  {
    id: 's8',
    title: 'Grah Puja',
    hindiTitle: 'गृह पूजन',
    image: Assets.homeCard,
    price: 1230.0,
    salePrice: 996.0,
    duration: '2 hrs',
    description:
      'Housewarming blessing to purify space and welcome positive energy.',
    includes: [
      'Vastu entry rituals',
      'Ganesh & Lakshmi pooja',
      'Havan',
    ],
    ritualOverview: [
      {
        title: 'Vastu Shuddhi',
        description: 'Naye ghar ki vastu shuddhi vidhi.',
      },
      {
        title: 'Ganesh Lakshmi Pooja',
        description: 'Sukh-samriddhi ke liye poojan.',
      },
      {
        title: 'Havan',
        description: 'Parivarik havan aur shanti paath.',
      },
      {
        title: 'Aarti',
        description: 'Pooja samapan par aarti.',
      },
    ],
  },
];

export const getPoojaById = id =>
  POOJA_SERVICES.find(s => s.id === id) ?? null;

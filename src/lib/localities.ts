// Locality landing pages: /appliance-repair-thanisandra/ etc.
// Each page has its own copy, photo, local notes, nearby areas and FAQs, so they aren't near-duplicates.
// Keep claims general and true: no office addresses, response times or reviews unless the owner confirms them.
import type { IconName } from '@/components/Icon';

export type LocalNote = { icon: IconName; appliance: string; title: string; text: string };
export type LocalFaq = { q: string; text: string };

export type Locality = {
  id: string;
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  photo: string;
  photoAlt: string;
  introHeading: string;
  intro: string[];
  notesHeading: string;
  notes: LocalNote[];
  nearby: string[];
  faqs: LocalFaq[];
};

export const localities: Locality[] = [
  {
    id: 'thanisandra',
    slug: 'appliance-repair-thanisandra',
    name: 'Thanisandra',
    metaTitle: 'Washing machine, fridge & AC repair in Thanisandra, Bangalore',
    metaDescription:
      'Washing machine, refrigerator and AC repair, servicing and cleaning at home in Thanisandra, Bangalore. ₹199 repair inspection, 365-day warranty on parts.',
    lede: 'Doorstep repair for washing machines, refrigerators and ACs, from the apartments along Thanisandra Main Road to the lanes towards Nagawara.',
    photo: 'technician-inspection',
    photoAlt: 'Illustration: technician inspecting a washing machine in a Bengaluru flat',
    introHeading: 'Repairs at your door in Thanisandra',
    intro: [
      'Most homes in Thanisandra are flats in apartment complexes, so a repair visit starts at the gate. When you book, share your apartment name, block and flat number. If your complex uses visitor approval, let the security desk or app know we’re coming.',
      'We diagnose the problem in your kitchen or utility area, share the repair estimate, and start only when you say yes. The ₹199 inspection is credited to the repair if you go ahead.',
    ],
    notesHeading: 'What we often see in Thanisandra homes',
    notes: [
      {
        icon: 'spin',
        appliance: 'Washing machine',
        title: 'Scale and slow draining',
        text: 'Hard borewell or tanker water leaves scale on the drum and heater and clogs filters. We clean the filter and check the drain pump and inlet valve.',
      },
      {
        icon: 'snow',
        appliance: 'AC',
        title: 'Weak cooling in the warm months',
        text: 'ACs that run for long hours collect dust on filters and coils, and cooling drops. A general service cleans them and checks the gas level.',
      },
      {
        icon: 'thermo',
        appliance: 'Refrigerator',
        title: 'Trouble after power cuts',
        text: 'Voltage dips and frequent power cuts can trip the compressor or damage the relay. We check the relay, the thermostat and the stabiliser connection.',
      },
    ],
    nearby: ['Hegde Nagar', 'Nagawara', 'Hennur', 'Kothanur', 'Rachenahalli', 'Jakkur', 'Hebbal'],
    faqs: [
      {
        q: 'Do you visit apartments in Thanisandra?',
        text: 'Yes. Share your apartment name, block and flat number when you book. If your complex needs visitor approval, let your security desk or app know we’re coming.',
      },
      {
        q: 'Is the free general service available in Thanisandra?',
        text: 'Yes. After your first booking, your next general service is free for any appliance if you book it within 6 months. Any parts or gas top-up needed are charged.',
      },
    ],
  },
  {
    id: 'hegde-nagar',
    slug: 'appliance-repair-hegde-nagar',
    name: 'Hegde Nagar',
    metaTitle: 'Washing machine, fridge & AC repair in Hegde Nagar, Bangalore',
    metaDescription:
      'Washing machine, fridge and AC repair, servicing and cleaning for flats and houses in Hegde Nagar, Bangalore. ₹199 repair inspection, ₹150 off your first repair.',
    lede: 'Washing machine, refrigerator and AC repair for Hegde Nagar’s flats and independent houses, and nearby in Kothanur and Sampigehalli.',
    photo: 'about-technician',
    photoAlt: 'Illustration: NammaRepair technician ready for a doorstep visit',
    introHeading: 'Flats or independent houses, we come to you',
    intro: [
      'Hegde Nagar has newer apartment complexes alongside independent houses. For a flat, share the apartment name, block and flat number. For a house, share the street and a landmark, and tell us if the AC’s outdoor unit is on the terrace or a high wall so we can plan the visit.',
      'Every visit starts with the ₹199 inspection: we find the fault, share the estimate, and you decide. If you go ahead, the ₹199 is credited and your first repair is ₹150 off.',
    ],
    notesHeading: 'Common repairs in Hegde Nagar',
    notes: [
      {
        icon: 'thermo',
        appliance: 'Refrigerator',
        title: 'Cooling problems after a move',
        text: 'Moving into a new flat? A fridge that was tilted or shaken in transit can cool poorly or get noisy. We check the gas, the compressor and the door seals.',
      },
      {
        icon: 'drop',
        appliance: 'Washing machine',
        title: '“No water” errors',
        text: 'Low or uneven pressure from overhead tanks can stop the machine filling. We check the inlet valve, the filter mesh and the water supply hose.',
      },
      {
        icon: 'snow',
        appliance: 'AC',
        title: 'Dusty outdoor units',
        text: 'Where there’s building work nearby, dust settles on the outdoor unit and blocks airflow. A general service cleans the condenser so the AC cools properly again.',
      },
    ],
    nearby: ['Thanisandra', 'Kothanur', 'Sampigehalli', 'Jakkur', 'Kogilu', 'Yelahanka'],
    faqs: [
      {
        q: 'Do you visit independent houses as well as flats in Hegde Nagar?',
        text: 'Yes. For a flat, share the apartment name, block and flat number. For an independent house, share the street and a landmark, and tell us if the AC outdoor unit is hard to reach.',
      },
      {
        q: 'Does the 365-day warranty apply in Hegde Nagar?',
        text: 'Yes. Parts we replace carry a 365-day NammaRepair warranty wherever we visit. Keep your repair bill to claim it.',
      },
    ],
  },
  {
    id: 'hennur',
    slug: 'appliance-repair-hennur',
    name: 'Hennur',
    metaTitle: 'AC, washing machine & fridge repair in Hennur, Bangalore',
    metaDescription:
      'AC, washing machine and fridge repair, servicing and cleaning at home in Hennur, Bangalore. Estimate before any work, ₹150 off your first repair.',
    lede: 'AC, washing machine and refrigerator repair at your door, along Hennur Main Road and across to Kalyan Nagar and HRBR Layout.',
    photo: 'ac-alternate',
    photoAlt: 'Split AC on a living room wall in a Bengaluru home',
    introHeading: 'Renting or owning in Hennur, you see the cost first',
    intro: [
      'Many Hennur homes are rented flats. Because we share the repair estimate before any work starts, you can forward it to your landlord and decide together. Nothing is repaired until you say yes.',
      'When you book, share your building name and flat number, or for an independent house the street and a nearby landmark. The ₹199 inspection is credited to the repair if you go ahead.',
    ],
    notesHeading: 'Repairs we often do in Hennur',
    notes: [
      {
        icon: 'drop',
        appliance: 'AC',
        title: 'Water dripping from the indoor unit',
        text: 'Usually a blocked drain pipe or a clogged filter, sometimes low gas freezing the coil. We clear the drain, clean the filter and check the gas.',
      },
      {
        icon: 'sound',
        appliance: 'Washing machine',
        title: 'Shaking and noise during spin',
        text: 'Common after a move: transit bolts left in, an uneven floor or worn drum bearings. We level the machine and check the drum, bearings and shock absorbers.',
      },
      {
        icon: 'snow',
        appliance: 'Refrigerator',
        title: 'Ice building up in the freezer',
        text: 'Frost that keeps coming back usually means a faulty defrost heater, timer or sensor. We test the defrost system and replace the part that has failed.',
      },
    ],
    nearby: ['Kalyan Nagar', 'HRBR Layout', 'Kothanur', 'Thanisandra', 'Horamavu', 'Banaswadi', 'Nagawara'],
    faqs: [
      {
        q: 'I rent my flat in Hennur. Can my landlord see the estimate first?',
        text: 'Yes. We share the repair estimate before any work starts, so you can forward it to your landlord and decide together. Nothing is repaired until you say yes.',
      },
      {
        q: 'Can you fix an AC that drips water indoors?',
        text: 'Usually, yes. Water dripping from the indoor unit is most often a blocked drain pipe or a dirty filter. We find the cause during the ₹199 inspection and share the estimate before any work.',
      },
    ],
  },
  {
    id: 'kalyan-nagar',
    slug: 'appliance-repair-kalyan-nagar',
    name: 'Kalyan Nagar',
    metaTitle: 'Fridge, washing machine & AC repair in Kalyan Nagar, Bangalore',
    metaDescription:
      'Fridge, washing machine and AC repair, servicing and cleaning at home in Kalyan Nagar, Bangalore. ₹199 repair inspection, 365-day warranty on parts.',
    lede: 'Refrigerator, washing machine and AC repair at your door in Kalyan Nagar, from HRBR Layout to the streets towards Kammanahalli and Banaswadi.',
    photo: 'refrigerator',
    photoAlt: 'Double-door refrigerator in a Bengaluru kitchen',
    introHeading: 'Independent houses and builder floors, we come to you',
    intro: [
      'Many Kalyan Nagar homes are independent houses or builder floors, with a separate home on each floor. When you book, tell us which floor you’re on and whether there’s a lift, and share a landmark near your street so we find you quickly.',
      'Most repairs are done where the appliance stands, so it doesn’t need to be carried downstairs. We diagnose the fault, share the estimate, and start only when you say yes.',
    ],
    notesHeading: 'What Kalyan Nagar homes call us for',
    notes: [
      {
        icon: 'thermo',
        appliance: 'Refrigerator',
        title: 'Light on, but not cooling',
        text: 'Usually a failed relay or thermostat, a blocked air vent or a gas leak. We test each one before we quote, so you pay for the actual fault.',
      },
      {
        icon: 'drain',
        appliance: 'Washing machine',
        title: 'Water left in the drum',
        text: 'Coins, hair clips and lint often block the drain pump or its filter. We clear the blockage and check the pump and drain hose.',
      },
      {
        icon: 'snow',
        appliance: 'AC',
        title: 'Won’t start or trips the power',
        text: 'Often a failed capacitor, a loose connection or a stabiliser that’s too small for the AC. We test the start-up circuit and tell you what needs replacing.',
      },
    ],
    nearby: ['Hennur', 'HRBR Layout', 'HBR Layout', 'Kammanahalli', 'Banaswadi', 'Horamavu', 'Babusapalya'],
    faqs: [
      {
        q: 'I live on an upper floor without a lift in Kalyan Nagar. Can you still repair my appliance?',
        text: 'Yes. Most repairs are done where the appliance stands, so it doesn’t need to be carried downstairs. Tell us the floor when you book so we can plan the visit.',
      },
      {
        q: 'My fridge light is on but it isn’t cooling. What will the visit cost?',
        text: 'The visit and diagnosis cost ₹199. We find the cause and share the repair estimate before any work starts. If you go ahead, the ₹199 is credited and your first repair is ₹150 off.',
      },
    ],
  },
];

export const localityBySlug = Object.fromEntries(localities.map((l) => [l.slug, l]));
export const localityByName = Object.fromEntries(localities.map((l) => [l.name, l]));

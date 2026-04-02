import {
  CharacterGender,
  CharacterStatus,
  PrismaClient,
} from '@prisma/client';

const prisma = new PrismaClient();

function img(seed: string): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/480/480`;
}

async function main(): Promise<void> {
  await prisma.character.deleteMany();

  const rows = [
    {
      name: 'Marcus Chen',
      image: img('marcus-chen'),
      description:
        'A pragmatic starship engineer who keeps the crew alive when systems fail in deep space.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Elena Vasquez',
      image: img('elena-vasquez'),
      description:
        'Former diplomat turned field agent; she negotiates under pressure and remembers every detail.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'River Okonkwo',
      image: img('river-okonkwo'),
      description:
        'Non-binary archivist cataloging lost colonies; prefers quiet libraries to loud briefings.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Jonas Pike',
      image: img('jonas-pike'),
      description:
        'Retired pilot haunted by a crash on Titan; still flies simulators every morning.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Sofia Delgado',
      image: img('sofia-delgado'),
      description:
        'Investigative journalist who exposed a black-market ring before disappearing without a trace.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'The Hollow Choir',
      image: img('hollow-choir'),
      description:
        'A collective identity adopted by underground artists; no confirmed individual behind the name.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Kai Watanabe',
      image: img('kai-watanabe'),
      description:
        'Status unknown after a relay station went dark; last ping showed unusual energy signatures.',
      status: CharacterStatus.UNKNOWN,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Amira Haddad',
      image: img('amira-haddad'),
      description:
        'Biologist missing after a storm; colleagues debate whether she deserted or was taken.',
      status: CharacterStatus.UNKNOWN,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'Subject 77',
      image: img('subject-77'),
      description:
        'Lab designation for an unidentified organism; records redacted beyond the summary line.',
      status: CharacterStatus.UNKNOWN,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Theo Grant',
      image: img('theo-grant'),
      description:
        'Mechanic with a talent for improvised repairs; keeps a dog named Orbit on long hauls.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Nadia Frost',
      image: img('nadia-frost'),
      description:
        'Cartographer mapping unstable wormholes; carries chalk and courage in equal measure.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'Gray Mercer',
      image: img('gray-mercer'),
      description:
        'Anonymous benefactor funding refugee ships; identity debated loudly on every forum thread.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Victor Hale',
      image: img('victor-hale'),
      description:
        'Security chief who died holding a bulkhead; his sacrifice bought twelve minutes of evac time.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Priya Menon',
      image: img('priya-menon'),
      description:
        'Doctor remembered for triage under fire; her clinic journals inspired new training manuals.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'Echo Nine',
      image: img('echo-nine'),
      description:
        'Drone persona with emergent humor; last upload ended mid-sentence during a solar flare.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Leo Anders',
      image: img('leo-anders'),
      description:
        'Scout reported missing near the nebula rim; beacons still occasionally spoof his old ID.',
      status: CharacterStatus.UNKNOWN,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Mira Collins',
      image: img('mira-collins'),
      description:
        'Chef who vanished mid-expedition; rumor says she found a habitable moon and stayed.',
      status: CharacterStatus.UNKNOWN,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'Unknown Benefactor',
      image: img('unknown-benefactor'),
      description:
        'Funding appears from blind accounts; auditors argue whether it is one person or many.',
      status: CharacterStatus.UNKNOWN,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Hassan Rahim',
      image: img('hassan-rahim'),
      description:
        'Teacher rebuilding schools after the war; searches often mention his community kitchens.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Clara Nguyen',
      image: img('clara-nguyen'),
      description:
        'Composer blending analog synths with orbital recordings; her concerts sell out in minutes.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'Riley Park',
      image: img('riley-park'),
      description:
        'They/them courier who routes packages through storms; customers praise reliability and speed.',
      status: CharacterStatus.ALIVE,
      gender: CharacterGender.UNKNOWN,
    },
    {
      name: 'Owen Blake',
      image: img('owen-blake'),
      description:
        'Detective who closed the docks case posthumously when evidence surfaced years later.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.MALE,
    },
    {
      name: 'Isabel Romero',
      image: img('isabel-romero'),
      description:
        'Activist whose speeches rallied millions; memorials cite her courage and careful wording.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.FEMALE,
    },
    {
      name: 'Null Vector',
      image: img('null-vector'),
      description:
        'Placeholder identity used in simulations; searching "vector" still returns odd duplicates.',
      status: CharacterStatus.DEAD,
      gender: CharacterGender.UNKNOWN,
    },
  ];

  await prisma.character.createMany({ data: rows });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e: unknown) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

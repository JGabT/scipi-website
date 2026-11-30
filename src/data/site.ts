export const site = {
  name: 'Sci-π',
  fullName: 'Science and Mathematics Organization',
  school: 'Agusan National High School',
  address: 'A.D. Curato St., Butuan City 8600, Philippines',
  tagline: 'Where science meets curiosity.',
  motto: 'Explore. Discover. Innovate.',
  facebook: 'https://www.facebook.com/profile.php?id=61565434139407',
  galleryAlbum:
    'https://drive.google.com/drive/folders/10X--Os59_ddLelOyqbptS48KCtPpUuXh?usp=drive_link',
  pro: {
    name: 'Cassie Ashanti G. Levy',
    role: 'Public Relations Officer',
    phone: '0969 228 1998',
    tel: '+639692281998',
  },
  advisers: [
    { name: 'Ms. Marjorie Jane Badilla', role: 'Science Adviser' },
    { name: 'Ms. Boutclyn N. Dahim', role: 'Mathematics Adviser' },
  ],
}

export type NavItem = { to: string; label: string }

export const nav: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/objectives', label: 'Objectives' },
  { to: '/activities', label: 'Activities' },
  { to: '/organization', label: 'Organization' },
  { to: '/constitution', label: 'Constitution' },
  { to: '/contact', label: 'Contact' },
]

export type Officer = {
  name: string
  role: string
  group: 'Executive' | 'Creatives' | 'Grade 12' | 'Grade 11'
}

export const officers: Officer[] = [
  { name: 'Justin Harris A. Ayado', role: 'President', group: 'Executive' },
  { name: 'Joffer B. Napoco', role: 'Vice President — External', group: 'Executive' },
  { name: 'Marriane G. Reyes', role: 'Vice President — Internal', group: 'Executive' },
  { name: 'Angel Faith Ontic', role: 'Secretary', group: 'Executive' },
  {
    name: 'Lemuel Benedicto Calamba',
    role: 'Assistant Secretary',
    group: 'Executive',
  },
  { name: 'Shahany A. Macuno', role: 'Treasurer', group: 'Executive' },
  { name: 'Kishi Hanz Zapanta', role: 'Auditor', group: 'Executive' },
  {
    name: 'Cassie Ashanti G. Levy',
    role: 'Public Relations Officer',
    group: 'Executive',
  },
  {
    name: 'Jullie Laurence P. Abucay',
    role: 'Assistant Public Relations Officer',
    group: 'Executive',
  },
  { name: 'Shania G. Migrino', role: 'Protocol Officer', group: 'Executive' },
  { name: 'Orjie J. Antepuesto', role: 'Creatives Committee', group: 'Creatives' },
  { name: 'Zane Owen Cabalde', role: 'Creatives Committee', group: 'Creatives' },
  { name: 'Jay Irich C. Japitana', role: 'Creatives Committee', group: 'Creatives' },
  { name: 'Aia Mysty F. Palima', role: 'Creatives Committee', group: 'Creatives' },
  { name: 'Samantha S. Roma', role: 'Creatives Committee', group: 'Creatives' },
  { name: 'Orsay Carrie T. Torrejos', role: 'Creatives Committee', group: 'Creatives' },
  { name: 'Rea Gian O. Autor', role: 'Grade 12 Representative', group: 'Grade 12' },
  { name: 'Stephen Jhan C. Calo', role: 'Grade 12 Representative', group: 'Grade 12' },
  {
    name: 'Roberto III F. Castañeda',
    role: 'Grade 12 Representative',
    group: 'Grade 12',
  },
  { name: 'Devone F. Clarito', role: 'Grade 12 Representative', group: 'Grade 12' },
  { name: 'Jan Jaime M. Dalogdog', role: 'Grade 12 Representative', group: 'Grade 12' },
  {
    name: 'Precious Cleofe M. Daquipil',
    role: 'Grade 12 Representative',
    group: 'Grade 12',
  },
  { name: 'Danilo John B. Leonard', role: 'Grade 12 Representative', group: 'Grade 12' },
  {
    name: 'Merian Grace R. Mondejar',
    role: 'Grade 12 Representative',
    group: 'Grade 12',
  },
  {
    name: 'Ella Joy Angelica C. Muñez',
    role: 'Grade 12 Representative',
    group: 'Grade 12',
  },
  { name: 'Angel Dawn T. Villasor', role: 'Grade 12 Representative', group: 'Grade 12' },
  { name: 'Juan Rico D. Beba', role: 'Grade 11 Representative', group: 'Grade 11' },
  { name: 'Jared P. Callope', role: 'Grade 11 Representative', group: 'Grade 11' },
  {
    name: 'Airam Carlo B. Cervantes',
    role: 'Grade 11 Representative',
    group: 'Grade 11',
  },
  {
    name: 'Edcian Theodore M. Joven',
    role: 'Grade 11 Representative',
    group: 'Grade 11',
  },
  { name: 'Jade Carl N. Lazo', role: 'Grade 11 Representative', group: 'Grade 11' },
  {
    name: 'Jhailie Shaira M. Monton',
    role: 'Grade 11 Representative',
    group: 'Grade 11',
  },
  { name: 'Mary Jennessyra Plaza', role: 'Grade 11 Representative', group: 'Grade 11' },
  { name: 'Rejomar Roa', role: 'Grade 11 Representative', group: 'Grade 11' },
  {
    name: 'Lyka Amirey S. Robillon',
    role: 'Grade 11 Representative',
    group: 'Grade 11',
  },
  { name: 'Noemi A. Tale', role: 'Grade 11 Representative', group: 'Grade 11' },
]

export const values = [
  {
    title: 'Curiosity',
    icon: 'sparkles',
    text: 'A passion for questioning, discovering, and learning.',
  },
  {
    title: 'Integrity',
    icon: 'shield',
    text: 'Honesty, accountability, and responsibility in academic pursuits.',
  },
  {
    title: 'Innovation',
    icon: 'bulb',
    text: 'Creativity in solving problems and exploring new ideas.',
  },
  {
    title: 'Excellence',
    icon: 'trophy',
    text: 'A commitment to academic growth, quality, and continuous improvement.',
  },
  {
    title: 'Collaboration',
    icon: 'users',
    text: 'Working together, sharing knowledge, and achieving common goals.',
  },
  {
    title: 'Service',
    icon: 'heart',
    text: 'Using knowledge, abilities, and initiatives to contribute to school and community.',
  },
] as const

export type Activity = {
  title: string
  tag: string
  icon: 'flask' | 'sigma' | 'rocket' | 'book' | 'presentation' | 'trophy'
  text: string
}

export const activities: Activity[] = [
  {
    title: 'Science Activities',
    tag: 'Hands-on',
    icon: 'flask',
    text: 'Experiments, investigations, demonstrations, and hands-on learning experiences that turn questions into discoveries.',
  },
  {
    title: 'Mathematics Challenges',
    tag: 'Problem solving',
    icon: 'sigma',
    text: 'Mathematical problem-solving activities, puzzles, challenges, and competitions that sharpen logical thinking.',
  },
  {
    title: 'STEM Projects & Innovations',
    tag: 'Build',
    icon: 'rocket',
    text: 'Learner-led projects that apply scientific and mathematical knowledge to real questions and real problems.',
  },
  {
    title: 'Tutorials & Learning Sessions',
    tag: 'Peer learning',
    icon: 'book',
    text: 'Peer learning, review sessions, and academic assistance where members learn with and from one another.',
  },
  {
    title: 'Workshops & Seminars',
    tag: 'Deepen',
    icon: 'presentation',
    text: 'Opportunities to deepen knowledge and skills in Science and Mathematics beyond the regular classroom.',
  },
  {
    title: 'Academic Engagements',
    tag: 'Compete',
    icon: 'trophy',
    text: 'Participation in Science and Mathematics events, projects, and activities inside or outside the school.',
  },
]

export const objectives = [
  {
    title: 'Spark interest',
    text: 'To inspire interest in Science and Mathematics among Grade 11 and Grade 12 learners through meaningful, hands-on learning experiences.',
  },
  {
    title: 'Serve our members',
    text: 'To provide Science and Mathematics-related activities for registered members, particularly Grade 11 learners.',
  },
  {
    title: 'Include every strand',
    text: 'To encourage participation in Science and Mathematics activities among Grade 12 learners, primarily STEM, and eligible learners from other strands.',
  },
  {
    title: 'Build and implement',
    text: 'To formulate and implement Science and Mathematics-related projects, activities, and educational initiatives.',
  },
  {
    title: 'Grow beyond the classroom',
    text: 'To enhance the scientific and mathematical capabilities of learners through participation in projects, activities, and learning opportunities inside and outside the school.',
  },
]

export const news = [
  {
    date: 'November 2026',
    tag: 'Announcement',
    title: 'Sci-π goes online',
    text: 'The organization now has a home on the web — a place to meet our officers, follow our programs, read our Constitution, and discover how to join.',
  },
  {
    date: 'September 2026',
    tag: 'Gallery',
    title: 'Science Fair 2026, in pictures',
    text: 'A day of experiments, exhibits, and shared curiosity. Browse the photos from the Senior High School Science Fair — red uniforms, big questions, and a community in motion.',
  },
]

export const galleryPhotos = [
  {
    src: '/gallery/science-fair-02.webp',
    caption: 'Science Fair 2026.',
    meta: 'Senior High School · September 5, 2026',
    alt: 'Sci-π members in red uniforms gathered under a red Science Fair banner at Agusan National High School.',
  },
  {
    src: '/gallery/science-fair-04.webp',
    caption: 'One organization, many interests.',
    meta: 'Science Fair 2026 · ANHS',
    alt: 'Sci-π members posing with red, yellow, and white balloons in front of the Science Fair backdrop.',
  },
  {
    src: '/gallery/science-fair-01.webp',
    caption: 'Science in motion.',
    meta: 'Opening program · Science Fair 2026',
    alt: 'A student speaks at a microphone beside a red, yellow, and white balloon arch during the Science Fair opening.',
  },
  {
    src: '/gallery/science-fair-03.webp',
    caption: 'Presenting, questioning, discovering.',
    meta: 'Science Fair 2026',
    alt: 'Sci-π members present and listen during the Science Fair program.',
  },
  {
    src: '/gallery/IMG_2957.webp',
    caption: 'The Sci-π community, together.',
    meta: 'Organization portrait · AY 2026–2027',
    alt: 'Sci-π members in red and white uniforms posing together in front of the school building.',
  },
  {
    src: '/gallery/science-fair-05.webp',
    caption: 'Curiosity, on display.',
    meta: 'Science Fair 2026',
    alt: 'Sci-π members and guests gather around the Science Fair stage and balloon arch.',
  },
]

export const constitutionSections = [
  {
    title: 'Membership',
    items: [
      'The organization is composed of qualified student members, including those who may be elected to serve as officers.',
      'Bona fide Senior High School learners of Agusan National High School have the right to apply for membership, subject to the organization’s prescribed qualifications and requirements.',
      'The admission and recruitment process shall be conducted openly, transparently, and accessibly.',
      'Members shall support the planning, implementation, and participation in organizational programs and activities.',
      'Only members who meet the qualifications prescribed in the Constitution shall be eligible to hold officer positions.',
    ],
  },
  {
    title: 'Officer qualifications',
    items: [
      'Must be a bona fide Senior High School learner of Agusan National High School at the time of application and throughout the term of service.',
      'Must demonstrate responsibility, good moral character, academic competence, and active participation in school or organization-related activities.',
      'Must have an average grade of at least 90% in both Mathematics and Science subjects.',
      'Must have no pending disciplinary case or record of serious misconduct that may affect the integrity of the organization.',
      'Must possess the willingness and capacity to serve with dedication, responsibility, and commitment to the objectives of the organization.',
      'Must be capable of performing duties with fairness, cooperation, and without conflict of interest.',
    ],
  },
  {
    title: 'Governance',
    items: [
      'The organization operates under its Constitution and By-Laws, which serve as the guiding framework for its membership, administration, leadership, responsibilities, activities, and organizational procedures.',
      'Its officers, committees, representatives, and advisers work collaboratively to uphold the organization’s objectives and ensure the proper conduct of its affairs.',
      'All organizational activities, programs, and initiatives shall be conducted in accordance with the policies and standards of the Department of Education and the regulations of the school administration.',
    ],
  },
  {
    title: 'Programs & participation',
    items: [
      'Sci-π provides Science and Mathematics-related activities for registered members, particularly Grade 11 learners.',
      'Participation is encouraged among Grade 12 learners, primarily STEM, and eligible learners from other strands.',
      'The organization formulates and implements projects, activities, and educational initiatives that enhance learners’ scientific and mathematical capabilities.',
    ],
  },
  {
    title: 'Our commitment',
    items: [
      'Sci-π remains committed to cultivating a culture of learning, discovery, collaboration, innovation, and responsibility among Senior High School learners.',
      'Through the pursuit of Science and Mathematics, the organization aspires to empower learners to become thoughtful individuals who contribute to their school, community, and society.',
    ],
  },
]

export const doc = {
  constitution: '/docs/sci-pi-constitution-by-laws-2026-2027.pdf',
}

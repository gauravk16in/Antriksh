export const events = [
  {
    id: 'antariksh-technical-hackathon',
    title: 'Antariksh Technical Hackathon',
    theme: 'Software in Space & Astronomy',
    description: 'An open innovation hackathon for students from every engineering branch.',
    date: null,
    location: null,
    teamSize: '2–4 students',
    registration: { method: 'google-form', url: null },
    briefing: [
      {
        id: 'overview',
        label: 'Overview',
        heading: 'The challenge',
        message: 'Pick a space or astronomy problem. Build a working prototype.',
        factsHeading: 'Team & entry',
        facts: [
          { label: 'Eligibility', value: 'All engineering branches' },
          { label: 'Registration', value: 'One Google Form per team' },
        ],
      },
      {
        id: 'registration',
        label: 'Registration',
        heading: 'Submit your idea',
        message: 'Submit one Google Form per team. Include an abstract that explains your problem, solution, and approach.',
        factsHeading: 'What to prepare',
        facts: [
          { label: 'Team lead', value: 'Team name, leader details, and contact information' },
          { label: 'Members', value: 'Names, USNs, departments, and years of study' },
          { label: 'Proposal', value: 'Project title, problem, abstract, and tools' },
        ],
      },
      {
        id: 'deliverables',
        label: 'Deliverables',
        heading: 'Show what you built',
        message: 'Prepare a working prototype, simulation, or demo. Submit the final pitch deck before the hackathon ends.',
        factsHeading: 'Pitch deck',
        facts: [
          { label: 'Problem', value: 'Challenge, proposed solution, and objectives' },
          { label: 'Build', value: 'Architecture, tools, and work completed' },
          { label: 'Demo', value: 'Prototype, what makes it distinct, and next steps' },
        ],
      },
    ],
  },
];

export const landing = {
  name: 'ANTARIKSH',
  institute: 'RNS Institute of Technology',
  clubLogo: '/assets/antariksh-logo.webp',
  instituteLogo: '/assets/rnsit-logo.webp',
  headline: 'Astronomy and Space Science Club',
  navigation: [
    { id: 'about', label: 'About', href: '/about' },
    { id: 'team', label: 'Team', href: '/team' },
    { id: 'join', label: 'Join', href: '#' },
  ],
  film: {
    poster: '/assets/landing-earth.jpg',
    video: '/assets/flight-departure.mp4',
    credit: 'Archival footage · NASA / STS-41B',
  },
};

export const about = {
  title: 'About Antariksh',
  image: '/assets/about-earth.jpg',
  description: 'ANTARIKSH is the Astronomy and Space Science Club of RNSIT, dedicated to exploring the wonders of the universe and nurturing scientific curiosity among students. Through telescope observations, stargazing sessions, workshops, exhibitions, and hands-on projects in rocket science and satellite technology, the club provides a platform for students to learn, innovate, and discover the fascinating world of space science.',
  inauguration: {
    title: 'Our inauguration',
    date: '2026-11-05',
    dateLabel: '5 November 2026',
    paragraphs: [
      { id: 'talk', text: 'We marked the beginning of our journey with an inaugural ceremony and an inspiring technical talk by Mr. Srinivas H. L, Senior ISRO Scientist.' },
      { id: 'faculty', text: 'The occasion was graced by Dr. Ramesh Babu H. S, Principal, along with our faculty coordinators Dr. Satish Kumar S and Dr. Smitha M. G.' },
      { id: 'student-leaders', text: 'Our student leaders, Venkatnaga Shreyas P. H (Founder & President) and Yuktha K Rajamanya (Vice-President), introduced the vision behind ANTARIKSH.' },
    ],
  },
};

export const team = {
  title: 'Meet the team',
  image: '/assets/team-lunar.webp',
  members: [
    { name: 'Venkatnaga Shreyas P H', role: 'Founder and President' },
    { name: 'Yuktha K Rajamanya', role: 'Vice President' },
    { name: 'Yuktha D', role: 'Core Committee' },
    { name: 'Vandana R', role: 'Core Committee' },
    { name: 'Ritvik K Murthy', role: 'Logistics and Operations Lead' },
    { name: 'Ranjitha N', role: 'DMC Co-Head' },
    { name: 'Vishal Wagmare', role: 'DMC Co-Head' },
    { name: 'Shrish Rahul Hukkeri', role: 'Technical Head' },
  ],
};

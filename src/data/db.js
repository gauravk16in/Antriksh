// Placeholder presentation data. Replace this collection with events fetched from the API later.
export const categories = [
  { id: 'events', label: 'Events', symbol: '✦', color: 'blue', blurb: 'Talks, stargazing nights and hackathons by Antariksh.' },
  { id: 'projects', label: 'Projects', symbol: '✣', color: 'green', blurb: 'Explore what our club is building.' },
  { id: 'crew', label: 'Crew', symbol: '✧', color: 'red', blurb: 'Meet the people behind Antariksh.' },
  { id: 'gallery', label: 'Gallery', symbol: '▣', color: 'yellow', blurb: 'Photos and moments from our club events.' },
];
export const markers = [
  { id: 'moonwatch', category: 'events', x: 53, y: 32, coordinates: { lat: 12.902, lng: 77.518 }, title: 'Moonwatch', location: 'RNSIT campus', description: 'A night of lunar observing.', status: 'Planned session', date: 'Date to be announced' },
  { id: 'sky-talk', category: 'events', x: 29, y: 66, coordinates: { lat: 12.908, lng: 77.508 }, title: 'Sky Talk', location: 'RNSIT campus', description: 'A conversation about the sky above us.', status: 'Details soon', date: 'Date to be announced' },
  { id: 'space-builds', category: 'projects', x: 63, y: 57, coordinates: { lat: 12.895, lng: 77.527 }, title: 'Space Builds', location: 'RNSIT campus', description: 'Explore what our club is building.', status: 'In progress', date: 'Updates coming soon' },
  { id: 'meet-crew', category: 'crew', x: 39, y: 48, coordinates: { lat: 12.898, lng: 77.51 }, title: 'Meet the Crew', location: 'RNSIT campus', description: 'Meet the people behind Antariksh.', status: 'Club crew', date: 'Profiles coming soon' },
  { id: 'gallery-wall', category: 'gallery', x: 66, y: 36, coordinates: { lat: 12.912, lng: 77.53 }, title: 'Club Gallery', location: 'RNSIT campus', description: 'Photos and moments from our club events.', status: 'Photos soon', date: 'Updated after every event' },
];
export const tickerMessages = ['EXPLORE THE ANTARIKSH MAP', 'SELECT A MARKER TO LEARN MORE', 'STUDENTS ✦ SPACE ✦ BIGGER TOMORROWS'];

export const landing = {
  name: 'ANTARIKSH',
  clubLabel: 'The Space Club',
    clubLogo: '/assets/club-logo.png',
  collegeLogo: '/assets/college-logo.png',
  institute: 'RNS Institute of Technology',
  headline: 'Astronomy and Space Science Club.',
  navigation: [
    { id: 'about', label: 'About', href: '/about' },
    { id: 'team', label: 'Team', href: null, description: null },
    { id: 'join', label: 'Join', description: 'Recruitment is open. The application link will be shared here.', href: null },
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

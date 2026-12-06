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
    details: [
      {
        title: 'Overview',
        description: 'Build practical solutions to challenges in space technology and astronomy. The hackathon brings together students in software, AI, electronics, mechanical design, civil engineering, and other disciplines to turn ideas into working projects.',
      },
      {
        title: 'Technical domains',
        description: 'These are starting points. Teams can combine tools and disciplines to suit their project.',
        items: [
          { title: 'MATLAB simulations', description: 'Mathematical modelling, computational analysis, and simulations of engineering or space systems.' },
          { title: 'CAD design and modelling', description: '3D modelling, structural design, mechanical systems, and computer-aided engineering.' },
          { title: 'Programming and software development', description: 'Python, C++, algorithms, software libraries, and application development.' },
          { title: 'AI and machine learning', description: 'Intelligent systems, predictive modelling, automation, and data analysis.' },
          { title: 'APIs and software integration', description: 'API development, third-party integrations, external libraries, and frameworks.' },
          { title: 'Space and astronomy', description: 'Space exploration, astronomical data analysis, computational astronomy, satellite applications, and space software.' },
        ],
      },
      {
        title: 'Team and project guidelines',
        description: 'Form a team of 2–4 students. Any engineering branch can participate, and teams are encouraged to bring together students from different departments.',
        items: [
          { title: 'Choose your own problem', description: 'Identify a challenge or opportunity relevant to space technology or astronomy.' },
          { title: 'Plan a feasible solution', description: 'Define the objectives, technical approach, implementation strategy, and tools you will use.' },
          { title: 'Build and demonstrate it', description: 'Develop a working prototype, simulation, application, or technical demonstration. Show how it works and where it could be applied.' },
          { title: 'Work from your submitted idea', description: 'Tell the organisers about any significant changes to the proposal you submitted during registration.' },
        ],
      },
      {
        title: 'Team registration and idea submission',
        description: 'Submit one Google Form per team. Prepare a short abstract and a summary that explain the problem, what you plan to build, and how your solution will work.',
        items: [
          { title: 'Team and leader information', description: 'Team name and the leader’s name, USN, department, year of study, phone number, and email address.' },
          { title: 'Team member information', description: 'Each member’s name, USN, department, and year of study, plus contact details where requested.' },
          { title: 'Project proposal', description: 'Project title, problem statement, abstract, solution summary, objectives, expected outcomes, technical approach, and implementation method.' },
          { title: 'Tools and relevance', description: 'Languages, frameworks, and tools you plan to use, potential applications in space technology or astronomy, and any contributions from other disciplines.' },
        ],
      },
      {
        title: 'Final pitch deck',
        description: 'Submit the final pitch deck before the hackathon ends. Use it to show what your team built during the event.',
        items: [
          { title: 'Project title', description: 'Name and brief introduction.' },
          { title: 'Problem statement', description: 'The challenge you are addressing.' },
          { title: 'Proposed solution', description: 'How your solution addresses the challenge.' },
          { title: 'Objectives', description: 'Your goals and intended outcomes.' },
          { title: 'Technical architecture', description: 'The system design, workflow, and implementation approach.' },
          { title: 'Technologies used', description: 'Languages, tools, libraries, APIs, and frameworks.' },
          { title: 'Implementation', description: 'Work completed during the hackathon.' },
          { title: 'Prototype or demonstration', description: 'A working demo, simulation, or design model.' },
          { title: 'Innovation', description: 'What makes the proposed solution distinct.' },
          { title: 'Future scope', description: 'Improvements, scalability, and real-world applications.' },
        ],
      },
      {
        title: 'What the hackathon aims to achieve',
        description: 'The hackathon gives students hands-on experience with emerging technologies and a chance to apply classroom knowledge to practical problems. It encourages research, creative problem-solving, and collaboration across departments to explore feasible, scalable ideas for space and astronomy.',
      },
    ],
  },
];

export const landing = {
  name: 'ANTARIKSH',
  institute: 'RNS Institute of Technology',
  clubLogo: '/assets/antariksh-logo.webp',
  instituteLogo: '/assets/rnsit-logo.webp',
  headline: 'A space club for curious minds.',
  navigation: [
    { id: 'about', label: 'About', href: '/about' },
    { id: 'team', label: 'Team', href: '#' },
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

import './crew-section.css';

const crewGroups = [
  {
    title: 'FACULTY COORDINATORS',
    members: [
      { name: 'Dr Smitha M G', role: 'Faculty Coordinator' },
      { name: 'Dr Sathish Kumar S', role: 'Faculty Coordinator'},
    ],
  },
  {
    title: 'CLUB LEADERSHIP',
    members: [
      { name: 'Venkatnaga Shreyas P H', role: 'Founder and President' },
      { name: 'Yuktha K Rajamanya', role: 'Vice President' },
    ],
  },
  {
    title: 'CORE COMMITTEE',
    members: [
      { name: 'Yuktha D', role: 'Core Committee' },
      { name: 'Vandana R', role: 'Core Committee' },
    ],
  },
  {
    title: 'OPERATIONS & DMC',
    members: [
      { name: 'Ritvik K Murthy', role: 'Logistics and Operations Lead' },
      { name: 'Ranjitha N', role: 'DMC Co-Head' },
      { name: 'Vishal Wagmare', role: 'DMC Co-Head' },
    ],
  },
  {
    title: 'Technical',
    members: [
      { name: 'Shrish Rahul Hukkeri', role: 'Technical Head' }
       ],
  },
];

export default function CrewSection() {
  return (
    <div className="crew-section">
      {crewGroups.map((group) => (
        <section className="crew-group" key={group.title}>
          <h3>{group.title}</h3>

          <div className="crew-grid">
            {group.members.map((member) => (
              <article className="crew-card" key={member.name}>
                <div className="crew-photo">
                    <span>PHOTO PLACEHOLDER</span>
                  </div>

                 <div className="crew-info">
                   <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

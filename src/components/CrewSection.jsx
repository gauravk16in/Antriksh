import './crew-section.css';

export default function CrewSection({ members }) {
  return (
    <ul className="crew-section" role="list">
      {members.map(({ name, role }) => (
        <li key={name}>
          <strong>{name}</strong>
          <span>{role}</span>
        </li>
      ))}
    </ul>
  );
}

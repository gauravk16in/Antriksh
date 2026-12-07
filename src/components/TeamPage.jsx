import { team } from '../data/db.js';
import ClubPageLayout from './ClubPageLayout.jsx';
import CrewSection from './CrewSection.jsx';

export default function TeamPage() {
  return (
    <ClubPageLayout activePage="team" title={team.title} image={team.image}>
      <CrewSection members={team.members} />
    </ClubPageLayout>
  );
}

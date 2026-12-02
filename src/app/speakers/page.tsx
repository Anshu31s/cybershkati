import SpeakersClient from "./SpeakersClient";

export const metadata = {
  title: 'Mentors & Speakers | Cyber Shakti Foundation',
  description: 'Meet the cybersecurity practitioners, defence veterans, forensic specialists, and educators supporting the Cyber Shakti internship.',
};

export default function SpeakersPageRoute() {
  return <SpeakersClient />;
}

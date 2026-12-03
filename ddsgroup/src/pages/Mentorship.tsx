import { Contact } from './Static';

/** Legacy /mentorship route alias redirecting to Contact page with Mentorship tab. */
export default function Mentorship() {
  return <Contact initialTab="mentorship" />;
}

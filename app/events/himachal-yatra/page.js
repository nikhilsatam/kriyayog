import EventPage from '../_components/EventPage';
import { EVENTS } from '@/lib/content';
const e = EVENTS.find(x => x.slug === 'himachal-yatra');
export default () => <EventPage e={e} />;

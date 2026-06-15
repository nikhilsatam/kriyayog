import EventPage from '../_components/EventPage';
import { EVENTS } from '@/lib/content';
const e = EVENTS.find(x => x.slug === '150th-satsang');
export default () => <EventPage e={e} />;

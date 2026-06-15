import EventPage from '../_components/EventPage';
import { EVENTS } from '@/lib/content';
const e = EVENTS.find(x => x.slug === 'girnar-yatra');
export default () => <EventPage e={e} />;

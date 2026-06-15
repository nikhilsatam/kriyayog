import EventPage from '../_components/EventPage';
import { EVENTS } from '@/lib/content';
const e = EVENTS.find(x => x.slug === 'creating-future-leaders');
export default () => <EventPage e={e} />;

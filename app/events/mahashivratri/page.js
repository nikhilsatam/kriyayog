import EventPage from '../_components/EventPage';
import { EVENTS } from '@/lib/content';
const e = EVENTS.find(x => x.slug === 'mahashivratri');
export default () => <EventPage e={e} />;

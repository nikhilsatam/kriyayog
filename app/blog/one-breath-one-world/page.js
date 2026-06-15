import BlogPost from '../_components/BlogPost';
import { ARTICLES } from '@/lib/content';
const a = ARTICLES.find(x => x.slug === 'one-breath-one-world');
export default () => <BlogPost a={a} />;

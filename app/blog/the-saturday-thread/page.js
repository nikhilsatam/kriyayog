import BlogPost from '../_components/BlogPost';
import { ARTICLES } from '@/lib/content';
const a = ARTICLES.find(x => x.slug === 'the-saturday-thread');
export default () => <BlogPost a={a} />;

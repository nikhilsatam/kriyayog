import BlogPost from '../_components/BlogPost';
import { ARTICLES } from '@/lib/content';
const a = ARTICLES.find(x => x.slug === 'the-lamp-and-the-breath');
export default () => <BlogPost a={a} />;

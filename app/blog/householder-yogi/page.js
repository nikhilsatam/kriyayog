import BlogPost from '../_components/BlogPost';
import { ARTICLES } from '@/lib/content';
const a = ARTICLES.find(x => x.slug === 'householder-yogi');
export default () => <BlogPost a={a} />;

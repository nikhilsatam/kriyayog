import BlogPost from '../_components/BlogPost';
import { ARTICLES } from '@/lib/content';
const a = ARTICLES.find(x => x.slug === 'lineage-not-institution');
export default () => <BlogPost a={a} />;

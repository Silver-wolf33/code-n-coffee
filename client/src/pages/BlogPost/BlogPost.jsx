import { Link, useParams } from 'react-router-dom';
import NotFound from '../NotFound/NotFound';
import { publishedPosts } from '../../data/blog';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function BlogPost() {
  const { slug } = useParams();
  const post = publishedPosts.find((item) => item.slug === slug);
  useDocumentTitle(post?.title);
  if (!post) return <NotFound />;
  return (
    <article className="section container">
      <Link to="/#blog">Back to Blog</Link>
      <h1>{post.title}</h1>
      {post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </article>
  );
}

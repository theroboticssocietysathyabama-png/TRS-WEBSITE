const css = `
.bp-page { padding-top: 70px; min-height: 100vh; }
.bp-hero { padding: 4rem 0 3rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; }
.bp-back { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.1em; color: var(--muted); margin-bottom: 1.5rem; transition: color 0.2s; text-decoration: none; }
.bp-back:hover { color: var(--cyan); }
.bp-tag { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--cyan); opacity: 0.75; margin-bottom: 0.75rem; }
.bp-title { font-family: var(--font-display); font-size: clamp(1.5rem, 3.5vw, 2.5rem); font-weight: 900; color: var(--white); line-height: 1.15; margin-bottom: 1.5rem; max-width: 800px; }
.bp-meta { display: flex; align-items: center; gap: 1.5rem; font-family: var(--font-mono); font-size: 0.72rem; flex-wrap: wrap; }
.bp-metaItem { display: flex; flex-direction: column; gap: 2px; }
.bp-metaLabel { font-size: 0.62rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--muted); }
.bp-metaSep { width: 1px; height: 28px; background: var(--border); }

.bp-featured-img {
  width: 100%;
  max-height: 450px;
  object-fit: cover;
  border-radius: 14px;
  margin-bottom: 2rem;
  border: 1px solid rgba(0, 212, 255, 0.2);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.bp-body { padding: 4rem 0 6rem; background: var(--bg2); }
.bp-layout { display: grid; grid-template-columns: 1fr 280px; gap: 4rem; align-items: start; }
.bp-excerpt { font-size: 1.05rem; color: rgba(232,240,255,0.6); line-height: 1.9; font-style: italic; margin-bottom: 1.75rem; }
.bp-divider { height: 1px; background: linear-gradient(90deg, var(--cyan), transparent); opacity: 0.2; margin-bottom: 1.75rem; }

.bp-prose { font-size: 1.05rem; color: rgba(232,240,255,0.78); line-height: 1.95; }
.bp-prose h1, .bp-prose h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; color: var(--white); margin: 2.2rem 0 1rem; letter-spacing: 0.05em; }
.bp-prose h3 { font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; color: var(--white); margin: 1.75rem 0 0.75rem; }
.bp-prose p { margin-bottom: 1.1rem; }
.bp-prose pre { background: #000508; border: 1px solid var(--border); padding: 1.4rem; overflow-x: auto; margin: 1.5rem 0; font-family: var(--font-mono); font-size: 0.88rem; color: var(--cyan); line-height: 1.7; border-radius: 8px; }
.bp-prose code { font-family: var(--font-mono); font-size: 0.85em; color: var(--cyan); background: rgba(0,212,255,0.08); padding: 2px 6px; border: 1px solid rgba(0,212,255,0.15); border-radius: 3px; }
.bp-prose pre code { background: none; border: none; padding: 0; color: inherit; }
.bp-prose ul, .bp-prose ol { padding-left: 1.5rem; margin-bottom: 1.1rem; }
.bp-prose li { margin-bottom: 0.35rem; }
.bp-prose strong { color: var(--white); font-weight: 700; }
.bp-prose a { color: var(--cyan); text-decoration: underline; }
.bp-prose table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
.bp-prose th, .bp-prose td { border: 1px solid rgba(0, 212, 255, 0.2); padding: 8px 14px; text-align: left; }
.bp-prose th { background: rgba(0, 212, 255, 0.1); color: var(--cyan); font-family: var(--font-mono); }

.bp-sidebar { position: sticky; top: 100px; }
.bp-sideCard { border: 1px solid var(--border); background: rgba(0,212,255,0.02); padding: 1.4rem; margin-bottom: 1.25rem; border-radius: 12px; }
.bp-sideTitle { font-family: var(--font-display); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-bottom: 1rem; }

.bp-authorRow { display: flex; align-items: center; gap: 0.85rem; text-decoration: none; margin-bottom: 0.75rem; }
.bp-authorRow:last-child { margin-bottom: 0; }
.bp-avatar { width: 42px; height: 42px; border: 1.5px solid var(--cyan); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 800; color: var(--cyan); font-size: 1.1rem; border-radius: 50%; flex-shrink: 0; object-fit: cover; box-shadow: 0 0 12px rgba(0,212,255,0.3); }
.bp-authorName { font-size: 0.95rem; color: var(--white); font-weight: 700; }
.bp-authorRole { font-family: var(--font-mono); font-size: 0.68rem; color: var(--cyan); margin-top: 2px; }

.bp-moreLink { display: block; font-size: 0.88rem; color: rgba(232,240,255,0.6); padding: 8px 0; border-bottom: 1px solid rgba(0,212,255,0.06); transition: color 0.2s; line-height: 1.4; text-decoration: none; }
.bp-moreLink:last-of-type { border-bottom: none; }
.bp-moreLink:hover { color: var(--cyan); }
.bp-allLink { display: block; margin-top: 0.85rem; font-family: var(--font-mono); font-size: 0.72rem; color: var(--cyan); transition: opacity 0.2s; text-decoration: none; }
.bp-allLink:hover { opacity: 0.7; }

@media (max-width: 900px) {
  .bp-layout { grid-template-columns: 1fr; gap: 2.5rem; }
  .bp-sidebar { position: static; }
}
@media (max-width: 640px) {
  .bp-hero { padding: 3rem 0 2rem; }
  .bp-body { padding: 2rem 0 3.5rem; }
  .bp-featured-img { max-height: 260px; margin-bottom: 1.25rem; border-radius: 10px; }
  .bp-prose { font-size: 0.98rem; line-height: 1.85; }
  .bp-prose pre { padding: 1rem; font-size: 0.82rem; }
}
`;

import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchBlogs, fetchBlogById } from '../../services/blogService';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { BlogItem, BlogAuthor } from '../../types/blog';
import type { TeamMember } from '../../types';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogItem | null>(null);
  const [more, setMore] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [post?.title, more.length]);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      fetchBlogById(id).catch(() => null),
      fetchBlogs({ status: 'Published' }).catch(() => []),
    ])
      .then(([found, all]) => {
        setPost(found);
        setMore(all.filter(p => (p.blogId || p._id) !== id).slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader fullScreen={true} />;
  if (!post) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <p style={{ color: 'var(--muted)' }}>Blog post not found.</p>
        <button className="btn" onClick={() => navigate('/blog')}><span>Back to Blog</span></button>
      </div>
    );
  }

  // Author details extraction
  let authorList: BlogAuthor[] = [];
  if (post.authors && post.authors.length > 0) {
    authorList = post.authors;
  } else {
    authorList = [{
      authorType: post.authorType || 'manual',
      memberId: post.memberId,
      authorName: post.authorName,
      authorRole: post.authorRole,
      authorPhoto: post.authorPhoto,
    }];
  }

  const primaryAuthorName = (() => {
    const first = authorList[0];
    if (first?.authorType === 'team' && first.memberId && typeof first.memberId === 'object') {
      return (first.memberId as TeamMember).name || 'TRS Author';
    }
    return first?.authorName || post.authorName || 'TRS Author';
  })();

  return (
    <div className={"bp-page"} ref={pageRef}>
      <style>{css}</style>

      {/* Hero Header */}
      <section className={"bp-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up">
            <Link to="/blog" className={"bp-back"}>← Back to Blog</Link>
            <div className={"bp-tag"}>{post.category || 'BLOG'}</div>
            <h1 className={"bp-title"}>{post.title}</h1>

            <div className={"bp-meta"}>
              <div className={"bp-metaItem"}>
                <span className={"bp-metaLabel"}>Author(s)</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>
                  {authorList.map(a => {
                    if (a.authorType === 'team' && a.memberId && typeof a.memberId === 'object') {
                      return (a.memberId as TeamMember).name;
                    }
                    return a.authorName || primaryAuthorName;
                  }).join(', ')}
                </span>
              </div>
              <div className={"bp-metaSep"} />
              <div className={"bp-metaItem"}>
                <span className={"bp-metaLabel"}>Published</span>
                <span>{new Date(post.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post Body */}
      <div className={"bp-body"}>
        <div className="container">
          <div className={"bp-layout"}>
            <article data-reveal="up">
              {post.featuredImage && (
                <img src={post.featuredImage} alt={post.title} className="bp-featured-img" />
              )}
              {post.description && <p className={"bp-excerpt"}>{post.description}</p>}
              <div className={"bp-divider"} />

              {/* Rich Content Render */}
              <div className={"bp-prose"}>
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
            </article>

            {/* Sidebar */}
            <aside className={"bp-sidebar"}>

              {/* Author & Co-Authors Info Card */}
              <div className={"bp-sideCard"}>
                <div className={"bp-sideTitle"}>
                  {authorList.length > 1 ? 'Authors & Co-Authors' : 'Author'}
                </div>

                {authorList.map((auth, idx) => {
                  let name = 'TRS Author';
                  let role = 'Contributor';
                  let photo = '';
                  let isTeam = auth.authorType === 'team';

                  if (auth.authorType === 'team' && auth.memberId && typeof auth.memberId === 'object') {
                    const m = auth.memberId as TeamMember;
                    name = m.name || name;
                    role = m.role || m.division || role;
                    photo = m.photo || '';
                  } else {
                    name = auth.authorName || name;
                    role = auth.authorRole || role;
                    photo = auth.authorPhoto || '';
                  }

                  const initial = name[0]?.toUpperCase() ?? 'T';

                  return isTeam ? (
                    <Link key={idx} to="/team" className="bp-authorRow">
                      {photo ? (
                        <img src={photo} alt={name} className="bp-avatar" />
                      ) : (
                        <div className="bp-avatar">{initial}</div>
                      )}
                      <div>
                        <div className="bp-authorName">🟢 {name}</div>
                        <div className="bp-authorRole">{role}</div>
                      </div>
                    </Link>
                  ) : (
                    <div key={idx} className="bp-authorRow">
                      {photo ? (
                        <img src={photo} alt={name} className="bp-avatar" />
                      ) : (
                        <div className="bp-avatar">{initial}</div>
                      )}
                      <div>
                        <div className="bp-authorName">{name}</div>
                        <div className="bp-authorRole">{role}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* More Posts */}
              {more.length > 0 && (
                <div className={"bp-sideCard"}>
                  <div className={"bp-sideTitle"}>More Posts</div>
                  {more.map(p => (
                    <Link key={p.blogId || p._id} to={`/blog/${p.blogId || p._id}`} className={"bp-moreLink"}>
                      {p.title}
                    </Link>
                  ))}
                  <Link to="/blog" className={"bp-allLink"}>← All posts</Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

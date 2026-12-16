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
.bp-excerpt {
  font-size: 1.05rem;
  color: rgba(232,240,255,0.6);
  line-height: 1.9;
  font-style: italic;
  margin-bottom: 1.75rem;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}
.bp-divider { height: 1px; background: linear-gradient(90deg, var(--cyan), transparent); opacity: 0.2; margin-bottom: 1.75rem; }

.bp-prose { font-size: 1.05rem; color: rgba(232,240,255,0.78); line-height: 1.95; }
.bp-prose h1, .bp-prose h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; color: var(--white); margin: 2.2rem 0 1rem; letter-spacing: 0.05em; }
.bp-prose h3 { font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; color: var(--white); margin: 1.75rem 0 0.75rem; }
.bp-prose p {
  margin-bottom: 1.1rem;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}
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

.bp-author-badge-primary {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(0, 212, 255, 0.15);
  color: var(--cyan);
  border: 1px solid rgba(0, 212, 255, 0.35);
  margin-top: 3px;
}

.bp-author-badge-co {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(232, 240, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  margin-top: 3px;
}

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
  .bp-hero { padding: 2.75rem 0 1.75rem; }
  .bp-body { padding: 1.8rem 0 3rem; }
  .bp-featured-img { max-height: 280px; margin-bottom: 1.25rem; border-radius: 12px; }
  .bp-prose { font-size: 0.98rem; line-height: 1.78; }
  .bp-prose pre { padding: 0.85rem; font-size: 0.8rem; }
  .bp-meta { gap: 0.8rem; }
}
@media (max-width: 480px) {
  .bp-hero { padding: 2.25rem 0 1.5rem; }
  .bp-body { padding: 1.5rem 0 2.5rem; }
  .bp-title { font-size: clamp(1.4rem, 6.5vw, 1.85rem); margin-bottom: 1rem; }
}
`;

import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchBlogs, fetchBlogById } from '../../services/blogService';
import { resolveMediaUrl } from '../../services/mediaUrl';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { BlogItem, BlogAuthor } from '../../types/blog';
import type { TeamMember } from '../../types';
import { parseBlogCover } from '../../utils/blogCover';

interface ParsedAuthor {
  name: string;
  role: string;
  photo: string;
  isTeam: boolean;
  division?: string;
  dept?: string;
}

function parsePhotoSrc(val?: string): string {
  if (!val) return '';
  try {
    const parsed = JSON.parse(val) as { src?: string };
    if (parsed && typeof parsed.src === 'string') return parsed.src;
  } catch {
    // Plain URL or data URL
  }
  return val;
}

function parseAuthors(blog: BlogItem): { primary: ParsedAuthor; coAuthors: ParsedAuthor[] } {
  const getAuthorObj = (auth: BlogAuthor): ParsedAuthor => {
    let name = 'TRS Author';
    let role = 'Contributor';
    let photo = '';
    let isTeam = false;
    let division = '';
    let dept = '';

    if (auth.authorType === 'team' && auth.memberId && typeof auth.memberId === 'object') {
      const m = auth.memberId as TeamMember;
      name = m.name || name;
      role = m.role || 'Member';
      photo = parsePhotoSrc(m.photo);
      division = (m as any).division || (m as any).team || '';
      dept = m.dept || '';
      isTeam = true;
    } else {
      name = auth.authorName || name;
      role = auth.authorRole || role;
      photo = parsePhotoSrc(auth.authorPhoto);
      isTeam = false;
    }

    return { name, role, photo, isTeam, division, dept };
  };

  if (blog.authors && blog.authors.length > 0) {
    const primary = getAuthorObj(blog.authors[0]);
    const coAuthors = blog.authors.slice(1).map(getAuthorObj);
    return { primary, coAuthors };
  }

  let primaryName = blog.authorName || 'TRS Author';
  let primaryRole = blog.authorRole || 'Contributor';
  let primaryPhoto = parsePhotoSrc(blog.authorPhoto);
  let isTeam = blog.authorType === 'team';
  let division = '';
  let dept = '';

  if (blog.authorType === 'team' && blog.memberId && typeof blog.memberId === 'object') {
    const m = blog.memberId as TeamMember;
    primaryName = m.name || primaryName;
    primaryRole = m.role || 'Member';
    primaryPhoto = parsePhotoSrc(m.photo);
    division = (m as any).division || (m as any).team || '';
    dept = m.dept || '';
    isTeam = true;
  }

  return {
    primary: { name: primaryName, role: primaryRole, photo: primaryPhoto, isTeam, division, dept },
    coAuthors: [],
  };
}

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogItem | null>(null);
  const [more, setMore] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [coverError, setCoverError] = useState(false);
  const [brokenAvatars, setBrokenAvatars] = useState<Record<string, boolean>>({});
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [post?.title, more.length]);

  useEffect(() => {
    if (post?.title) {
      document.title = `${post.title} | The Robotics Society — Sathyabama`;
    }
  }, [post?.title]);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setCoverError(false);
    setBrokenAvatars({});
    Promise.all([
      fetchBlogById(id).catch(() => null),
      fetchBlogs({ status: 'Published' }).catch(() => []),
    ])
      .then(([found, all]) => {
        if (cancelled) return;
        setPost(found);
        setMore(
          all
            .filter(
              p =>
                p.blogId !== id &&
                p._id !== id &&
                (!found || (p._id !== found._id && (!found.blogId || p.blogId !== found.blogId)))
            )
            .slice(0, 3)
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <Loader fullScreen={true} />;
  if (!post) {
    return (
      <div className="bp-page">
        <style>{css}</style>
        <section className="bp-hero" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <HeroCanvas />
          <div className="cyber-grid" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="bp-tag">ARTICLE NOT FOUND</div>
            <h1 className="bp-title" style={{ margin: '0 auto 1.5rem', textAlign: 'center' }}>Blog Post Not Found</h1>
            <p style={{ color: 'rgba(232, 240, 255, 0.7)', maxWidth: '520px', margin: '0 auto 2rem', fontSize: '0.95rem' }}>
              The publication you are looking for may have been moved, archived, or is temporarily unavailable.
            </p>
            <Link to="/blog" className="btn" style={{ display: 'inline-flex' }}>
              <span>← Return to Blogs</span>
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const { primary, coAuthors } = parseAuthors(post);
  const primaryInitial = primary.name?.[0]?.toUpperCase() ?? 'T';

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
              {/* Primary Author */}
              <div className={"bp-metaItem"}>
                <span className={"bp-metaLabel"}>Author</span>
                <span style={{ color: '#fff', fontWeight: 700 }}>
                  {primary.name}
                </span>
              </div>

              {/* Co-Authors (only if present) */}
              {coAuthors.length > 0 && (
                <>
                  <div className={"bp-metaSep"} />
                  <div className={"bp-metaItem"}>
                    <span className={"bp-metaLabel"}>{coAuthors.length > 1 ? 'Co-Authors' : 'Co-Author'}</span>
                    <span style={{ color: 'rgba(232, 240, 255, 0.85)', fontWeight: 600 }}>
                      {coAuthors.map(c => c.name).join(', ')}
                    </span>
                  </div>
                </>
              )}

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
              {(() => {
                const cover = parseBlogCover(post.featuredImage, post.title);
                return cover.src && !coverError ? (
                  <img
                    src={resolveMediaUrl(cover.src)}
                    alt={cover.alt || post.title}
                    className="bp-featured-img"
                    style={{ objectFit: cover.fit, objectPosition: cover.position }}
                    onError={() => setCoverError(true)}
                  />
                ) : null;
              })()}
              {post.description && <p className={"bp-excerpt"}>{post.description}</p>}
              <div className={"bp-divider"} />

              {/* Rich Content Render */}
              <div className={"bp-prose"}>
                <ReactMarkdown
                  components={{
                    a: ({ node, ...props }) => (
                      <a {...props} target="_blank" rel="noopener noreferrer" />
                    ),
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>
            </article>

            {/* Sidebar */}
            <aside className={"bp-sidebar"}>

              {/* Primary Author Card */}
              <div className={"bp-sideCard"}>
                <div className={"bp-sideTitle"}>Primary Author</div>
                {primary.isTeam ? (
                  <Link to="/team" className="bp-authorRow" style={{ textDecoration: 'none' }}>
                    {primary.photo && !brokenAvatars['primary'] ? (
                      <img
                        src={resolveMediaUrl(primary.photo)}
                        alt={primary.name}
                        className="bp-avatar"
                        onError={() => setBrokenAvatars(prev => ({ ...prev, primary: true }))}
                      />
                    ) : (
                      <div className="bp-avatar">{primaryInitial}</div>
                    )}
                    <div>
                      <div className="bp-authorName">{primary.name}</div>
                      <div className="bp-authorRole">{primary.role} {primary.division ? `• ${primary.division}` : ''}</div>
                      <span className="bp-author-badge-primary">Author</span>
                    </div>
                  </Link>
                ) : (
                  <div className="bp-authorRow">
                    {primary.photo && !brokenAvatars['primary'] ? (
                      <img
                        src={resolveMediaUrl(primary.photo)}
                        alt={primary.name}
                        className="bp-avatar"
                        onError={() => setBrokenAvatars(prev => ({ ...prev, primary: true }))}
                      />
                    ) : (
                      <div className="bp-avatar">{primaryInitial}</div>
                    )}
                    <div>
                      <div className="bp-authorName">{primary.name}</div>
                      <div className="bp-authorRole">{primary.role}</div>
                      <span className="bp-author-badge-primary">Author</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Co-Authors Card (only if co-authors exist) */}
              {coAuthors.length > 0 && (
                <div className={"bp-sideCard"}>
                  <div className={"bp-sideTitle"}>{coAuthors.length > 1 ? 'Co-Authors' : 'Co-Author'}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {coAuthors.map((co, idx) => {
                      const coInitial = co.name[0]?.toUpperCase() ?? 'C';
                      const coKey = `co-${idx}`;
                      return co.isTeam ? (
                        <Link key={idx} to="/team" className="bp-authorRow" style={{ textDecoration: 'none' }}>
                          {co.photo && !brokenAvatars[coKey] ? (
                            <img
                              src={resolveMediaUrl(co.photo)}
                              alt={co.name}
                              className="bp-avatar"
                              onError={() => setBrokenAvatars(prev => ({ ...prev, [coKey]: true }))}
                            />
                          ) : (
                            <div className="bp-avatar">{coInitial}</div>
                          )}
                          <div>
                            <div className="bp-authorName">{co.name}</div>
                            <div className="bp-authorRole">{co.role} {co.division ? `• ${co.division}` : ''}</div>
                            <span className="bp-author-badge-co">Co-Author</span>
                          </div>
                        </Link>
                      ) : (
                        <div key={idx} className="bp-authorRow">
                          {co.photo && !brokenAvatars[coKey] ? (
                            <img
                              src={resolveMediaUrl(co.photo)}
                              alt={co.name}
                              className="bp-avatar"
                              onError={() => setBrokenAvatars(prev => ({ ...prev, [coKey]: true }))}
                            />
                          ) : (
                            <div className="bp-avatar">{coInitial}</div>
                          )}
                          <div>
                            <div className="bp-authorName">{co.name}</div>
                            <div className="bp-authorRole">{co.role}</div>
                            <span className="bp-author-badge-co">Co-Author</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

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

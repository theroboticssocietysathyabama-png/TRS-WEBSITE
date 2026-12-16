const css = `
.bl-page { padding-top: 70px; min-height: 100vh; }

/* ── Hero Section ── */
.bl-hero {
  padding: 5.5rem 0 4rem;
  background: var(--bg1);
  border-bottom: 1px solid var(--border);
  position: relative;
  overflow: hidden;
  text-align: center;
}
.bl-heroContent {
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.bl-heroTitle {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  font-weight: 900;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0 0 1.5rem 0;
  text-shadow: 0 0 30px rgba(0, 212, 255, 0.4);
  line-height: 1.15;
  text-align: center;
}
.bl-heroDesc {
  font-family: var(--font-body);
  font-size: clamp(1.05rem, 1.8vw, 1.22rem);
  font-weight: 700;
  color: #e8f0ff;
  line-height: 1.95;
  letter-spacing: 0.015em;
  margin: 0 auto;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
  max-width: 920px;
}

.bl-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.bl-card {
  background: rgba(3, 8, 28, 0.82);
  border: 1px solid rgba(0, 212, 255, 0.18);
  border-radius: 16px;
  padding: 1.75rem;
  position: relative;
  overflow: hidden;
  transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.bl-card::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 2px;
  background: var(--cyan);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.32s;
}

.bl-card:hover {
  transform: translateY(-5px);
  background: rgba(0, 212, 255, 0.04);
  border-color: rgba(0, 212, 255, 0.5);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 212, 255, 0.2);
}

.bl-card:hover::after { transform: scaleX(1); }

.bl-card-cover {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 1.25rem;
  border: 1px solid rgba(0, 212, 255, 0.2);
}

.bl-cardTag {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--cyan);
  opacity: 0.85;
  margin-bottom: 0.6rem;
}

.bl-cardTitle {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.65rem;
  line-height: 1.35;
}

.bl-cardExcerpt {
  font-size: 0.88rem;
  color: rgba(232, 240, 255, 0.68);
  line-height: 1.7;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 1.5rem;
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  -webkit-hyphens: auto;
  -ms-hyphens: auto;
  overflow-wrap: break-word;
  word-break: normal;
}

.bl-cardMeta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  border-top: 1px solid rgba(0, 212, 255, 0.12);
  padding-top: 1rem;
  margin-top: auto;
}

/* Multi Author & Co-Author Stack */
.bl-authors-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.bl-author-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.bl-author-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--cyan);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.bl-coauthor-line {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.76rem;
  color: rgba(232, 240, 255, 0.65);
  font-family: var(--font-body);
}

.bl-coauthor-label {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: rgba(0, 212, 255, 0.7);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.bl-author-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.bl-avatar-img {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(0, 212, 255, 0.5);
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.2);
}

.bl-avatar-fallback {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.15);
  border: 1px solid rgba(0, 212, 255, 0.4);
  color: var(--cyan);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bl-author-name { font-size: 0.84rem; font-weight: 700; color: #ffffff; line-height: 1.1; }
.bl-author-role { font-family: var(--font-mono); font-size: 0.62rem; color: var(--cyan); }

@media (max-width: 992px) {
  .bl-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .bl-hero { padding: 3.5rem 0 2.5rem; }
}
@media (max-width: 640px) {
  .bl-grid { grid-template-columns: 1fr; width: 100%; max-width: 100%; margin: 0; gap: 1.25rem; }
  .bl-card { padding: 1.4rem 1.2rem; border-radius: 16px; width: 100%; }
  .bl-card-cover { height: 180px; margin-bottom: 1.15rem; }
  .bl-cardTitle { font-size: 1.15rem; }
  .bl-cardExcerpt { font-size: 0.9rem; line-height: 1.65; }
}
@media (max-width: 480px) {
  .bl-hero { padding: 2.75rem 0 2rem; }
  .bl-heroTitle { margin-bottom: 1rem; }
  .bl-heroDesc { font-size: 0.98rem; line-height: 1.7; }
  .bl-card { padding: 1.25rem 1.15rem; }
}
`;

import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchBlogs } from '../../services/blogService';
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

export default function Blog() {
  const [posts, setPosts] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [brokenAvatars, setBrokenAvatars] = useState<Record<string, boolean>>({});
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [posts.length]);

  useEffect(() => {
    let cancelled = false;
    fetchBlogs({ status: 'Published' })
      .then(d => {
        if (!cancelled) {
          setPosts(d);
          setBrokenAvatars({});
        }
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const renderAuthorInfo = (p: BlogItem) => {
    const { primary, coAuthors } = parseAuthors(p);
    const primaryInitial = primary.name?.[0]?.toUpperCase() ?? 'T';
    const postKey = p.blogId || p._id || p.title;
    const avatarFailed = Boolean(brokenAvatars[postKey]);

    let coAuthorsText = '';
    if (coAuthors.length === 1) {
      coAuthorsText = coAuthors[0].name;
    } else if (coAuthors.length === 2) {
      coAuthorsText = `${coAuthors[0].name} and ${coAuthors[1].name}`;
    } else if (coAuthors.length > 2) {
      const allExceptLast = coAuthors.slice(0, -1).map(c => c.name).join(', ');
      coAuthorsText = `${allExceptLast} and ${coAuthors[coAuthors.length - 1].name}`;
    }

    return (
      <div className="bl-authors-section">
        {/* Primary Author */}
        <div className="bl-author-line">
          <div className="bl-author-pill">
            {primary.photo && !avatarFailed ? (
              <img
                src={resolveMediaUrl(primary.photo)}
                alt={primary.name}
                className="bl-avatar-img"
                onError={() => setBrokenAvatars(prev => ({ ...prev, [postKey]: true }))}
              />
            ) : (
              <div className="bl-avatar-fallback">{primaryInitial}</div>
            )}
            <div>
              <div className="bl-author-name">{primary.name}</div>
              <div className="bl-author-role">Author {primary.role ? `• ${primary.role}` : ''}</div>
            </div>
          </div>
        </div>

        {/* Co-Authors (only if present) */}
        {coAuthors.length > 0 && (
          <div className="bl-coauthor-line">
            <span className="bl-coauthor-label">Co-authored by:</span>
            <span style={{ color: '#e8f0ff', fontWeight: 600 }}>{coAuthorsText}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={"bl-page"} ref={pageRef}>
      <style>{css}</style>

      {/* Hero Header */}
      <section className={"bl-hero"}>
        <HeroCanvas />
        <div className="cyber-grid" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div data-reveal="up" className="bl-heroContent">
            <h1 className="bl-heroTitle">Our <span className="accent">Insights</span></h1>
            <p className={"bl-heroDesc"}>
              Explore the intellectual landscape of The Robotics Society — Sathyabama, where technical perspectives, emerging technologies, and innovative ideas converge. Our articles delve into robotics, artificial intelligence, engineering, and the evolving technologies shaping the future, offering insights that encourage curiosity, critical thinking, and continuous exploration.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className={`section section-darker`}>
        <div className="container">
          {loading && <Loader fullScreen={false} />}
          {!loading && posts.length === 0 && <div className="empty-state">No published blogs found. Check back soon!</div>}

          {!loading && posts.length > 0 && (
            <div className={"bl-grid"} data-reveal-group data-reveal-stagger="0.08">
              {posts.map(p => {
                const cover = parseBlogCover(p.featuredImage, p.title);
                return (
                  <Link key={p.blogId || p._id} to={`/blog/${p.blogId || p._id}`} className={"bl-card"} data-reveal-item data-reveal="up" data-hover-tilt>
                    {cover.src && (
                      <img
                        src={resolveMediaUrl(cover.src)}
                        alt={cover.alt || p.title}
                        className="bl-card-cover"
                        style={{ objectFit: cover.fit, objectPosition: cover.position }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    )}
                  <div className={"bl-cardTag"}>{p.category || 'BLOG'}</div>
                  <h3 className={"bl-cardTitle"}>{p.title}</h3>
                  <p className={"bl-cardExcerpt"}>{p.description}</p>
                  <div className={"bl-cardMeta"}>
                    {renderAuthorInfo(p)}
                    <span style={{ flexShrink: 0 }}>{new Date(p.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                  </div>
                </Link>
              );
            })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

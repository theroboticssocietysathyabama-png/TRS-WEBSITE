const css = `
.bl-page { padding-top: 70px; min-height: 100vh; }
.bl-hero { padding: 4.5rem 0 3.5rem; background: var(--bg1); border-bottom: 1px solid var(--border); position: relative; overflow: hidden; }
.bl-heroDesc { font-size: 1.05rem; color: rgba(232,240,255,0.72); max-width: 580px; line-height: 1.85; margin-top: 0.85rem; }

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

/* Multi Co-Author Stack */
.bl-authors-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.bl-author-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.bl-avatar-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(0, 212, 255, 0.4);
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.2);
}

.bl-avatar-fallback {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0, 212, 255, 0.15);
  border: 1px solid rgba(0, 212, 255, 0.4);
  color: var(--cyan);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bl-author-name { font-size: 0.84rem; font-weight: 700; color: #ffffff; line-height: 1.1; }
.bl-author-role { font-family: var(--font-mono); font-size: 0.62rem; color: var(--cyan); }

@media (max-width: 992px) { .bl-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .bl-grid { grid-template-columns: 1fr; } }
`;

import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import { fetchBlogs } from '../../services/blogService';
import { useScrollAnimations } from '../../hooks/useScrollAnimations';
import HeroCanvas from '../../components/HeroCanvas';
import type { BlogItem, BlogAuthor } from '../../types/blog';
import type { TeamMember } from '../../types';

export default function Blog() {
  const [posts, setPosts] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const pageRef = useRef<HTMLDivElement>(null);

  useScrollAnimations(pageRef, [posts.length]);

  useEffect(() => {
    fetchBlogs({ status: 'Published' })
      .then(d => setPosts(d))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const renderAuthors = (p: BlogItem) => {
    let authorList: BlogAuthor[] = [];
    if (p.authors && p.authors.length > 0) {
      authorList = p.authors;
    } else if (p.authorName) {
      authorList = [{
        authorType: p.authorType || 'manual',
        memberId: p.memberId,
        authorName: p.authorName,
        authorRole: p.authorRole,
        authorPhoto: p.authorPhoto,
      }];
    }

    return (
      <div className="bl-authors-row">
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

          const content = (
            <div key={idx} className="bl-author-pill">
              {photo ? (
                <img src={photo} alt={name} className="bl-avatar-img" />
              ) : (
                <div className="bl-avatar-fallback">{initial}</div>
              )}
              <div>
                <div className="bl-author-name">{name}</div>
                <div className="bl-author-role">{role}</div>
              </div>
            </div>
          );

          return isTeam ? (
            <Link key={idx} to="/team" style={{ textDecoration: 'none' }} onClick={e => e.stopPropagation()}>
              {content}
            </Link>
          ) : (
            content
          );
        })}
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
          <div data-reveal="up">
            <p className="section-label">Transmission Log</p>
            <h1 className="section-title">Club <span className="accent">Blog</span></h1>
            <p className={"bl-heroDesc"}>Build logs, competition reports, tutorials, and dispatches from the lab floor.</p>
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
              {posts.map(p => (
                <Link key={p.blogId || p._id} to={`/blog/${p.blogId || p._id}`} className={"bl-card"} data-reveal-item data-reveal="up" data-hover-tilt>
                  {p.featuredImage && (
                    <img src={p.featuredImage} alt={p.title} className="bl-card-cover" />
                  )}
                  <div className={"bl-cardTag"}>{p.category || 'BLOG'}</div>
                  <h3 className={"bl-cardTitle"}>{p.title}</h3>
                  <p className={"bl-cardExcerpt"}>{p.description}</p>
                  <div className={"bl-cardMeta"}>
                    {renderAuthors(p)}
                    <span>{new Date(p.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

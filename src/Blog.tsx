import {ArrowLeft, ArrowUpRight, Clock} from 'lucide-react';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import {author, posts, type Block, type Post} from './blog';
import CtaBand from './CtaBand';
import './legal.css';

const fmtDate = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('pl-PL', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});

export function BlogIndex() {
  return <div className="zf-page">
    <SiteHeader current="/blog/"/>
    <main id="top">
      <section className="zf-hero zf-hero-compact">
        <div className="zf-hero-bg" aria-hidden="true"><span/><span/></div>
        <div className="container">
          <nav className="zf-breadcrumb" aria-label="Okruszki"><a href="/"><ArrowLeft size={14} aria-hidden="true"/> ZuForce</a><span aria-hidden="true">/</span><span>Blog</span></nav>
          <p className="zf-kicker">BLOG · PORADNIKI DLA FIRM</p>
          <h1 className="zf-h1">Strony WWW i Google<br/><span className="zf-gradient">bez żargonu.</span></h1>
          <p className="zf-lead">Praktyczne poradniki dla właścicieli małych firm: ile kosztuje strona, jak być widocznym w Google i w Mapach.</p>
        </div>
      </section>
      <section className="zf-section">
        <div className="container">
          <div className="zf-grid zf-grid-2">
            {posts.map(p => <a className="zf-card zf-post-card zf-case-card" key={p.slug} href={`/blog/${p.slug}/`}>
              {p.cover && <div className="zf-case-thumb"><img src={p.cover} alt="" width={1030} height={625} loading="lazy"/></div>}
              <span className="zf-card-meta">{p.tag} · <Clock size={13} aria-hidden="true"/> {p.readingMinutes} min</span>
              <h2>{p.h1}</h2>
              <p>{p.excerpt}</p>
              <span className="zf-link">Czytaj <ArrowUpRight size={16} aria-hidden="true"/></span>
            </a>)}
          </div>
        </div>
      </section>
      <CtaBand/>
    </main>
    <SiteFooter/>
    
  </div>;
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case 'h2': return <h2 key={i}>{block.text}</h2>;
    case 'p': return <p key={i}>{block.text}</p>;
    case 'ul': return <ul key={i}>{block.items.map(t => <li key={t}>{t}</li>)}</ul>;
    case 'ol': return <ol key={i}>{block.items.map(t => <li key={t}>{t}</li>)}</ol>;
    case 'tip': return <aside key={i} className="zf-tip"><strong>{block.title}</strong><p>{block.text}</p></aside>;
    case 'img': return <figure key={i} className="zf-figure"><img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy"/>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
    case 'pair': return <figure key={i} className="zf-figure zf-figure-pair"><div>{block.images.map(im => <img key={im.src} src={im.src} alt={im.alt} width={1030} height={625} loading="lazy"/>)}</div>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
    case 'cta': return <aside key={i} className="zf-inline-cta"><p>{block.text}</p><a className="zf-btn zf-btn-primary" href={block.href}>{block.label} <ArrowUpRight size={16} aria-hidden="true"/></a></aside>;
  }
}

export function BlogPost({post}: {post: Post}) {
  const others = posts.filter(p => p.slug !== post.slug);
  return <div className="zf-page">
    <SiteHeader current="/blog/"/>
    <main id="top">
      <article>
        <header className="zf-hero zf-hero-compact">
          <div className="zf-hero-bg" aria-hidden="true"><span/><span/></div>
          <div className="container zf-article-head">
            <nav className="zf-breadcrumb" aria-label="Okruszki"><a href="/"><ArrowLeft size={14} aria-hidden="true"/> ZuForce</a><span aria-hidden="true">/</span><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span>{post.tag}</span></nav>
            <p className="zf-kicker">{post.tag.toUpperCase()}</p>
            <h1 className="zf-h1 zf-h1-article">{post.h1}</h1>
            <p className="zf-lead">{post.description}</p>
            <p className="zf-article-meta">{author.name}, {author.role} · <time dateTime={post.updated}>{fmtDate(post.updated)}</time> · <Clock size={14} aria-hidden="true"/> {post.readingMinutes} min czytania</p>
          </div>
        </header>
        <div className="container zf-prose">{post.body.map(renderBlock)}</div>
      </article>
      {others.length > 0 && <section className="zf-section zf-section-alt">
        <div className="container">
          <p className="zf-kicker">CZYTAJ TAKŻE</p>
          <div className="zf-grid zf-grid-2">
            {others.map(p => <a className="zf-card zf-post-card" key={p.slug} href={`/blog/${p.slug}/`}><span className="zf-card-meta">{p.tag}</span><h2>{p.h1}</h2><p>{p.excerpt}</p><span className="zf-link">Czytaj <ArrowUpRight size={16} aria-hidden="true"/></span></a>)}
          </div>
        </div>
      </section>}
      <CtaBand/>
    </main>
    <SiteFooter/>
    
  </div>;
}

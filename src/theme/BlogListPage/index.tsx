import React, {type ReactNode, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import SearchMetadata from '@theme/SearchMetadata';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import type {Props} from '@theme/BlogListPage';
import NewsletterPanel from '@site/src/components/NewsletterPanel';
import Reveal from '@site/src/components/Reveal';
import GlyphField from '@site/src/components/GlyphField';
import PixelIcon, {PIXEL_ICONS, type PixelFrames} from '@site/src/components/PixelIcon';
import {useSiteData} from '@site/src/components/site';

function BlogListPageMetadata(props: Props): ReactNode {
  const {metadata} = props;
  const {
    siteConfig: {title: siteTitle},
  } = useDocusaurusContext();
  const {blogDescription, blogTitle, permalink} = metadata;
  const isBlogOnlyMode = permalink === '/';
  const title = isBlogOnlyMode ? siteTitle : blogTitle;

  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function getTopTags(props: Props) {
  const byTag = new Map<string, {label: string; permalink: string; count: number}>();

  props.items.forEach(({content}) => {
    content.metadata.tags.forEach((tag) => {
      const current = byTag.get(tag.permalink);
      byTag.set(tag.permalink, {
        label: tag.label,
        permalink: tag.permalink,
        count: (current?.count ?? 0) + 1,
      });
    });
  });

  return [...byTag.values()].sort((left, right) => right.count - left.count).slice(0, 6);
}

type Project = {
  name: string;
  description: string;
  href: string;
  signal: string;
  icon: PixelFrames;
};

const PROJECTS: Project[] = [
  {
    name: 'HAPI MCP',
    description: 'Turn API contracts into tools AI systems can use.',
    href: 'https://hapi.mcp.com.ai',
    signal: 'Open source + cloud',
    icon: PIXEL_ICONS.hapi,
  },
  {
    name: 'Qontent Tube',
    description: 'A local-first voiceover workspace for scripts that change often.',
    href: 'https://qontent.tube',
    signal: 'Desktop product',
    icon: PIXEL_ICONS.qontent,
  },
  {
    name: 'APICove',
    description: 'A workbench for designing, testing and shipping APIs.',
    href: 'https://apicove.com',
    signal: 'Developer platform',
    icon: PIXEL_ICONS.apicove,
  },
];

function ProjectCard({project}: {project: Project}): ReactNode {
  const [active, setActive] = useState(false);
  return (
    <Link
      href={project.href}
      className="lr-mode-card"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}>
      <span className="lr-mode-card__top">
        <span>{project.signal}</span>
        <span className="lr-mode-card__plus" aria-hidden="true">+</span>
      </span>
      <span className="lr-mode-card__icon">
        <PixelIcon frames={project.icon} active={active} />
      </span>
      <span className="lr-mode-card__name">{project.name}</span>
      <span className="lr-mode-card__desc">{project.description}</span>
    </Link>
  );
}

function formatDate(date: string, withYear = false): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    ...(withYear ? {year: 'numeric'} : {}),
    timeZone: 'UTC',
  });
}

function minutes(readingTime?: number): string | null {
  return readingTime ? `${Math.max(1, Math.ceil(readingTime))} min` : null;
}

function BlogListPageContent(props: Props): ReactNode {
  const {metadata, items} = props;
  const {brand, social} = useSiteData();
  const isFirstPage = metadata.page === 1;
  const topTags = getTopTags(props);
  const [featured, ...rest] = items.map((item) => item.content.metadata);
  const listPosts = isFirstPage ? rest : items.map((item) => item.content.metadata);

  return (
    <BlogLayout>
      <div className="lr-home lr-home--v2">
        {isFirstPage ? (
          <>
            <section className="lr-hero2" aria-labelledby="lr-home-title">
              <GlyphField />
              <svg className="lr-hero2__rings" viewBox="0 0 1200 1200" aria-hidden="true">
                <circle cx="600" cy="600" r="560" />
                <circle cx="600" cy="600" r="420" />
                <circle cx="600" cy="600" r="280" strokeDasharray="2 8" />
                <path d="M40 600h1120M600 40v1120" strokeDasharray="2 10" />
              </svg>
              <div className="lr-hero2__inner">
                <p className="lr-kicker">
                  <span className="lr-kicker__dot" aria-hidden="true" />
                  Independent product lab · Est. {brand.foundedYear}
                </p>
                <h1 id="lr-home-title" className="lr-hero2__title">
                  Question defaults.
                  <br />
                  Build what’s <span className="lr-accent-word">next.</span>
                </h1>
                <p className="lr-hero2__lede">
                  Stubborn questions become useful software. We explore AI, APIs and developer
                  infrastructure — then ship the tools we wish existed.
                </p>
                <div className="lr-actions">
                  <Link className="lr-btn lr-btn--primary" to="/labs">
                    Enter the labs <span aria-hidden="true">→</span>
                  </Link>
                  <a className="lr-btn lr-btn--ghost" href="#latest">
                    Read the field notes
                  </a>
                </div>
                <div className="lr-mode-grid">
                  {PROJECTS.map((project) => (
                    <ProjectCard key={project.name} project={project} />
                  ))}
                </div>
                <Link className="lr-more-link" to="/labs">
                  Explore every project <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>

            <p className="lr-manifesto2" aria-label="How we work">
              <span>We question</span>
              <i aria-hidden="true">/</i>
              <span>We prototype</span>
              <i aria-hidden="true">/</i>
              <span>We break things</span>
              <i aria-hidden="true">/</i>
              <span>We ship</span>
            </p>

            <section className="lr-thesis2" aria-labelledby="lr-thesis-title">
              <Reveal className="lr-thesis2__intro">
                <p className="lr-kicker">Operating thesis</p>
                <h2 id="lr-thesis-title" className="lr-h2">
                  Default paths are optimized for <span className="lr-accent-word">yesterday.</span>
                </h2>
                <p className="lr-muted-copy">
                  The status quo is useful until it becomes invisible. We make assumptions visible,
                  test them in public, and turn what we find into products.
                </p>
              </Reveal>
              <Reveal as="ol" className="lr-steps" delay={100}>
                <li>
                  <b>01</b>
                  <span>Find the constraint everyone learned to tolerate.</span>
                </li>
                <li>
                  <b>02</b>
                  <span>Build a smaller, sharper alternative.</span>
                </li>
                <li>
                  <b>03</b>
                  <span>Document the scars and release the work.</span>
                </li>
              </Reveal>
            </section>
          </>
        ) : null}

        <section id="latest" className="lr-notes" aria-labelledby="lr-notes-title">
          <div className="lr-notes__head">
            <div>
              <p className="lr-kicker">Field notes{isFirstPage ? '' : ` · Page ${metadata.page}`}</p>
              <h2 id="lr-notes-title" className="lr-h2">
                Ideas with dirt under their nails.
              </h2>
            </div>
            {topTags.length ? (
              <nav className="lr-chips" aria-label="Topics">
                <Link className="lr-chip lr-chip--on" to="/archive">
                  All
                </Link>
                {topTags.map((tag) => (
                  <Link key={tag.permalink} className="lr-chip" to={tag.permalink}>
                    {tag.label}
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>

          {isFirstPage && featured ? (
            <Link className="lr-featured" to={featured.permalink}>
              <span className="lr-featured__media">
                {featured.frontMatter?.image ? (
                  <img src={String(featured.frontMatter.image)} alt="" loading="lazy" />
                ) : (
                  <PixelIcon frames={PIXEL_ICONS.apicove} loop interval={900} />
                )}
              </span>
              <span className="lr-featured__body">
                <span className="lr-featured__meta">
                  Latest dispatch · {formatDate(featured.date, true)}
                  {minutes(featured.readingTime) ? ` · ${minutes(featured.readingTime)}` : ''}
                </span>
                <span className="lr-featured__title">{featured.title}</span>
                {featured.description ? (
                  <span className="lr-featured__desc">{featured.description}</span>
                ) : null}
                <span className="lr-more-link">
                  Read the argument <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          ) : null}

          <ul className="lr-post-list">
            {listPosts.map((post) => (
              <li key={post.permalink}>
                <Link className="lr-post-row" to={post.permalink}>
                  <span className="lr-post-row__date">{formatDate(post.date)}</span>
                  <span className="lr-post-row__title">{post.title}</span>
                  {post.tags[0] ? <span className="lr-post-row__tag">{post.tags[0].label}</span> : null}
                  <span className="lr-post-row__mins">{minutes(post.readingTime)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <BlogListPaginator metadata={metadata} />
        </section>

        {isFirstPage ? (
          <section className="lr-community" aria-labelledby="lr-community-title">
            <p className="lr-kicker">Join the rebellion</p>
            <h2 id="lr-community-title" className="lr-h2">
              Built in public. Better with you in it.
            </h2>
            <div className="lr-community__grid">
              <Link className="lr-tile" to="/contact">
                <b>01 · Ask</b>
                <strong>What default should we question next?</strong>
                <span>Send a stubborn question. The best ones become field notes — credited to you.</span>
              </Link>
              <Link className="lr-tile" href={social.github}>
                <b>02 · Build</b>
                <strong>Star, fork, file the issue.</strong>
                <span>HAPI MCP and the lab’s tools live on GitHub. Newcomers welcome.</span>
              </Link>
              <Link className="lr-tile" href={social.youtube}>
                <b>03 · Watch</b>
                <strong>The weekly signal, on video.</strong>
                <span>Experiments recorded as they happen — wins, scars and all.</span>
              </Link>
            </div>
          </section>
        ) : null}

        <NewsletterPanel />
      </div>
    </BlogLayout>
  );
}

export default function BlogListPage(props: Props): ReactNode {
  return (
    <HtmlClassNameProvider
      className={[
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      ].join(' ')}>
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}

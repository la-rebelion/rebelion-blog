import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import NewsletterForm from '@site/src/components/NewsletterForm';
import GlyphField from '@site/src/components/GlyphField';
import {useSiteData} from '@site/src/components/site';

const PERKS = [
  'Hands-on posts about AI tooling, MCP, DevOps and cloud-native workflows.',
  'Opinionated breakdowns of systems, products and engineering tradeoffs.',
  'Direct links to new articles, videos and experiments from the lab.',
];

export default function SubscribePage() {
  const {newsletter, social} = useSiteData();

  return (
    <Layout
      title="Newsletter"
      description="Subscribe to La Rebelion Labs for practical essays on AI, DevOps, cloud-native architecture, and systems thinking.">
      <main className="lr-subscribe2">
        <section className="lr-hero2 lr-subscribe2__hero" aria-labelledby="lr-sub-title">
          <GlyphField />
          <div className="lr-site-shell lr-subscribe2__inner">
            <div className="lr-subscribe2__copy">
              <p className="lr-kicker">
                <span className="lr-kicker__dot" aria-hidden="true" />
                Newsletter
              </p>
              <h1 id="lr-sub-title" className="lr-hero2__title">
                Follow the field notes, not the <span className="lr-accent-word">noise.</span>
              </h1>
              <p className="lr-hero2__lede">{newsletter.description}</p>
              <div className="lr-subscribe2__form">
                <NewsletterForm />
              </div>
              <p className="lr-subscribe2__alt">
                Prefer pulling to pushing? <Link href={social.rss}>Subscribe by RSS</Link> or go
                back to the <Link to="/">latest writing</Link>.
              </p>
            </div>
            <ol className="lr-steps lr-subscribe2__perks" aria-label="What you get">
              {PERKS.map((perk, i) => (
                <li key={perk}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>{perk}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </Layout>
  );
}

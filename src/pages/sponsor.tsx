import {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Reveal from '@site/src/components/Reveal';
import GlyphField from '@site/src/components/GlyphField';
import PixelIcon, {PIXEL_ICONS} from '@site/src/components/PixelIcon';
import {useSiteData} from '@site/src/components/site';

// ── Types ─────────────────────────────────────────────────────────────────────

type SponsorMethod = {
  name: string;
  href: string;
  cta: string;
  note: string;
};

type DebtQuadrant = {
  title: string;
  focus: string;
  move: string;
};

// Pricing tiers in sponsor-tiers.json are intentionally not rendered.
type SponsorData = {
  meta: {updated_at: string; version: string};
  methods: SponsorMethod[];
  debt_quadrants: DebtQuadrant[];
};

const RECOMMENDED = 'GitHub Sponsors';

const FUNDS = [
  {title: 'Open tools', text: 'HAPI MCP and the lab’s open-source work, maintained in public.'},
  {title: 'Field notes', text: 'Essays, architecture guidance and patterns you can apply this week.'},
  {title: 'Experiments in public', text: 'Prototypes, videos and postmortems — including the ones that failed.'},
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function SponsorPage() {
  const {social} = useSiteData();
  const [data, setData] = useState<SponsorData | null>(null);

  useEffect(() => {
    fetch('/sponsor-tiers.json')
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  // GitHub Sponsors first: it is where builders already are.
  const methods = [...(data?.methods ?? [])].sort(
    (a, b) => Number(b.name === RECOMMENDED) - Number(a.name === RECOMMENDED),
  );
  const githubSponsors =
    methods.find((m) => m.name === RECOMMENDED)?.href ?? 'https://github.com/sponsors/la-rebelion';
  const debtQuadrants = data?.debt_quadrants ?? [];

  return (
    <Layout
      title="Sponsor"
      description="Keep La Rebelion Labs independent. Support the lab via GitHub Sponsors, Stripe, PayPal, or Buy Me a Coffee.">
      <main className="lr-sponsor2">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="lr-hero2 lr-hero2--sponsor" aria-labelledby="lr-sponsor-title">
          <GlyphField />
          <div className="lr-site-shell lr-sponsor2__hero">
            <div className="lr-sponsor2__hero-copy">
              <p className="lr-kicker">Support the rebellion</p>
              <h1 id="lr-sponsor-title" className="lr-hero2__title">
                Keep the lab <span className="lr-accent-word">independent.</span>
              </h1>
              <p className="lr-hero2__lede">
                AI-generated software debt is piling up and engineering teams are nervous. Sponsors
                keep our essays, open tools and playbooks candid — written for builders, not for
                vendors.
              </p>
              <div className="lr-actions">
                <Link className="lr-btn lr-btn--primary" href={githubSponsors}>
                  Sponsor on GitHub <span aria-hidden="true">→</span>
                </Link>
                <a className="lr-btn lr-btn--ghost" href="#ways">
                  Other ways to support
                </a>
              </div>
            </div>
            <div className="lr-sponsor2__heart">
              <PixelIcon frames={PIXEL_ICONS.heart} loop interval={700} />
            </div>
          </div>
        </section>

        <div className="lr-site-shell">
          {/* ── What it funds ────────────────────────────────────── */}
          <Reveal as="section" className="lr-block" aria-labelledby="lr-funds-title">
            <p className="lr-kicker">What your support funds</p>
            <h2 id="lr-funds-title" className="lr-h2">
              Three things stay free and honest.
            </h2>
            <div className="lr-funds">
              {FUNDS.map((item, i) => (
                <div key={item.title}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ── Platforms ────────────────────────────────────────── */}
          <section id="ways" className="lr-block" aria-labelledby="lr-ways-title">
            <div className="lr-block__head">
              <div>
                <p className="lr-kicker">Choose your platform</p>
                <h2 id="lr-ways-title" className="lr-h2">
                  Pick whatever is already in your wallet.
                </h2>
              </div>
              <p className="lr-muted-copy lr-block__aside">
                Any amount, one-time or monthly. Cancel anytime — no lock-in, no ceremonies.
              </p>
            </div>
            <ul className="lr-method-list">
              {methods.map((method, i) => (
                <li key={method.name}>
                  <Link
                    className="lr-method-row"
                    href={method.href}
                    target="_blank"
                    rel="noreferrer noopener">
                    <span className="lr-method-row__n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="lr-method-row__name">
                      <strong>{method.name}</strong>
                      {method.name === RECOMMENDED ? (
                        <em className="lr-badge">Best for builders</em>
                      ) : null}
                    </span>
                    <span className="lr-method-row__note">{method.note}</span>
                    <span className="lr-method-row__cta">
                      {method.cta} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Non-monetary ─────────────────────────────────────── */}
          <section className="lr-block" aria-labelledby="lr-free-title">
            <p className="lr-kicker">No budget? Still a rebel.</p>
            <h2 id="lr-free-title" className="lr-h2">
              Support that costs nothing.
            </h2>
            <div className="lr-community__grid lr-community__grid--four">
              <Link className="lr-tile" href={social.github}>
                <strong>Star a repo</strong>
                <span>Stars help other builders find the tools.</span>
              </Link>
              <Link className="lr-tile" to="/archive">
                <strong>Share an essay</strong>
                <span>Send one field note to the teammate who needs it.</span>
              </Link>
              <Link className="lr-tile" href={social.github}>
                <strong>Contribute</strong>
                <span>File an issue, fix a doc, open a PR.</span>
              </Link>
              <Link className="lr-tile" to="/subscribe">
                <strong>Subscribe</strong>
                <span>Inbox-first updates from the lab.</span>
              </Link>
            </div>
          </section>

          {/* ── Debt matrix ──────────────────────────────────────── */}
          {debtQuadrants.length ? (
            <section className="lr-block lr-debt" aria-labelledby="lr-debt-title">
              <div className="lr-debt__intro">
                <p className="lr-kicker">Where the work points</p>
                <h2 id="lr-debt-title" className="lr-h2">
                  Four kinds of debt we hunt.
                </h2>
                <p className="lr-muted-copy">
                  We help platform teams, product engineers and technical leaders move from panic to
                  clarity.
                </p>
              </div>
              <div className="lr-debt__grid">
                {debtQuadrants.map((q) => (
                  <div key={q.title}>
                    <b>{q.focus}</b>
                    <strong>{q.title}</strong>
                    <span>{q.move}</span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* ── Close ────────────────────────────────────────────── */}
          <section className="lr-block lr-close">
            <p className="lr-close__quote">
              “If this helped you save time, improve, or learn something new, your recognition and
              support will be appreciated.”
            </p>
            <p className="lr-close__by">— Adrian, La Rebelion Labs</p>
            <div className="lr-actions">
              <Link className="lr-btn lr-btn--primary" href={githubSponsors}>
                Become a sponsor <span aria-hidden="true">→</span>
              </Link>
              <Link className="lr-btn lr-btn--ghost" to="/subscribe">
                Prefer the newsletter
              </Link>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}

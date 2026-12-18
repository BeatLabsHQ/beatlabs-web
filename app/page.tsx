import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowIcon, Btn, ChevronIcon, Head, MailIcon, Shell } from '@/components/chrome'
import { AppCell, STATUS } from '@/components/cells'
import { Autoplay } from '@/components/autoplay'
import { PhoneSlider, type PhoneSlide } from '@/components/phone-slider'
import { company, devProducts, products, publishedProducts, studios } from '@/data/portfolio'
import { domainOf, storeLinks } from '@/lib/ctas'
import { homeFacts } from '@/lib/facts'

export const metadata: Metadata = {
  alternates: { canonical: 'https://beatlabs.ae' },
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="10" cy="10" r="8" /><path d="M6.5 10.5l2.5 2.5 4.5-5" />
    </svg>
  )
}
function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 5h6a3 3 0 013 3v11a2 2 0 00-2-2H4zM20 5h-6a3 3 0 00-3 3v11a2 2 0 012-2h7z" />
    </svg>
  )
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  )
}

export default function Home() {
  const ordered = [...publishedProducts].sort((a, b) => Number(b.flagship) - Number(a.flagship))
  const links: { href: string; label: string; icon?: string; mark?: string }[] = [
    ...ordered.filter(p => p.siteUrl).map(p => ({ href: p.siteUrl!, label: p.siteUrl!.replace('https://', '').split('/')[0], icon: p.icon })),
    ...studios.map(s => ({ href: s.url, label: s.url.replace('https://', ''), icon: s.icon, mark: s.mark })),
  ]
  const app = (slug: string): PhoneSlide[] => {
    const p = publishedProducts.find(x => x.slug === slug)
    return p?.screens?.[0] ? [{ src: p.screens[0], name: p.displayName, kind: 'app', href: `/apps/${p.slug}` }] : []
  }
  // Real captures only: the app screens from the fichas, the studios' live sites (public/hero, see PROVENANCE.md).
  const phone: PhoneSlide[] = [
    ...app('nibango'),
    ...app('blab'),
    { src: '/hero/truelove-web.webp', name: studios[0].name, kind: 'studio website', href: studios[0].url, external: true },
    ...app('curb'),
    ...app('raved'),
    { src: '/hero/estrela-web.webp', name: studios[1].name, kind: 'studio website', href: studios[1].url, external: true },
  ]
  const facts = homeFacts(products, company.brandSince)
  return (
    <Shell current="home">
      {/* HERO: what beatLabs does in one line, and one phone cycling through the real work */}
      <section className="hero-home" aria-label="beatLabs">
        <div className="copy">
          <p className="eyebrow">beatLabs · Design &amp; engineering lab · Dubai</p>
          <h1 className="h1">We design and engineer digital products. Our own, and yours.</h1>
          <p className="body">Native iOS and Android apps of our own, designed, engineered and run in-house — and two studios for client work, {studios[0].name} and {studios[1].name}.</p>
          <div className="actions">
            <Btn href="/apps" black>See the apps</Btn>
            <Btn href="/studios" arrow={false}>Our studios</Btn>
          </div>
        </div>
        <PhoneSlider slides={phone} />
      </section>

      {/* PROOF: checkable numbers, computed from the portfolio */}
      <ul className="facts" aria-label="beatLabs in numbers">
        {facts.map(f => <li key={f.label}><b>{f.value}</b><span>{f.label}</span></li>)}
      </ul>

      {/* SHOWCASE: one product at a time, the icons below switch it (radio-driven, no JS) */}
      <section className="showcase" aria-label="Featured apps">
        {ordered.map((p, i) => (
          <input key={p.slug} type="radio" name="showcase" id={`s${i}`} defaultChecked={i === 0} aria-label={`Show ${p.displayName}`} />
        ))}
        <div className="slides">
          {ordered.map((p, i) => {
            const prev = (i - 1 + ordered.length) % ordered.length
            const next = (i + 1) % ordered.length
            const stores = storeLinks(p, 'beatlabs-home')
            return (
              <article key={p.slug} className="slide" aria-label={p.displayName}>
                <label className="arrow arrow--prev" htmlFor={`s${prev}`} aria-label={`Previous: ${ordered[prev].displayName}`}><ChevronIcon left /></label>
                <label className="arrow arrow--next" htmlFor={`s${next}`} aria-label={`Next: ${ordered[next].displayName}`}><ChevronIcon /></label>
                {p.icon && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="icon" src={p.icon} alt={`${p.displayName} icon`} width={240} height={240} />
                )}
                <div>
                  <h2 className="h1">{p.displayName}</h2>
                  <p className="sub">{p.tagline}</p>
                  <p className="body">{p.oneLiner} <span className="mark">{STATUS[p.status]}</span></p>
                  <div className="actions">
                    {stores.map(l => <Btn key={l.label} href={l.href} external black>{l.label}</Btn>)}
                    {stores.length === 0 && p.siteUrl && <Btn href={p.siteUrl} external black>Open {domainOf(p.siteUrl)}</Btn>}
                    <Btn href={`/apps/${p.slug}`} arrow={false}>Learn more</Btn>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div className="dots" role="tablist" aria-label="Choose an app">
          {ordered.map((p, i) => (
            <label key={p.slug} htmlFor={`s${i}`} title={p.displayName}>
              {p.icon && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.icon} alt="" width={28} height={28} />
              )}
            </label>
          ))}
        </div>
        <div className="pips" aria-hidden="true">
          {ordered.map((p, i) => <label key={p.slug} htmlFor={`s${i}`} />)}
        </div>
        <Autoplay group="showcase" interval={5000} />
      </section>

      {/* THE GRID */}
      <Head title="Apps that stand on their own" />
      <section className="cells cells--4" aria-label="All apps">
        {ordered.map(p => <AppCell key={p.slug} app={p} />)}
        {devProducts.map(p => <AppCell key={p.slug} app={p} />)}
      </section>

      {/* STUDIOS BANNER */}
      <section className="banner" aria-label="Studios">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="photo" src="/apps/founder.webp" width={800} height={534} alt="Javier Estrela, founder, on location" />
        <div className="copy">
          <h2 className="h2">Two studios, open for client work</h2>
          <ul>
            <li><CheckIcon /><span><b>{studios[0].name}</b>{studios[0].tagline}</span></li>
            <li><CheckIcon /><span><b>{studios[1].name}</b>{studios[1].tagline}</span></li>
          </ul>
          <div className="actions">
            <Btn href="/studios" arrow={false}>About the studios</Btn>
          </div>
        </div>
      </section>

      {/* FIND US */}
      <div className="band links" style={{ marginTop: 'var(--section)' }}>
        <div>
          <div className="head" style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <h2 className="h2">Find us across the internet</h2>
            <span className="label">Every brand, its own domain</span>
          </div>
          <section className="cells cells--3">
            {links.map(l => (
              <a key={l.href} href={l.href} className="cell" target="_blank" rel="noopener noreferrer">
                {l.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.icon} alt="" width={32} height={32} />
                ) : l.mark ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.mark} alt="" className="mark-img" width={512} height={99} />
                ) : null}
                <span className="more">{l.label}<ArrowIcon /></span>
              </a>
            ))}
          </section>
        </div>
      </div>

      {/* SUPPORT */}
      <section className="support" aria-label="Contact">
        <div className="cell">
          <div className="row-ic"><BookIcon /><div><div className="h4">Company & legal</div><p className="line">Licence, address, founder, and where each product keeps its privacy policy and terms.</p></div></div>
          <Link href="/legal" className="btn btn--black">Read<ArrowIcon up={false} /></Link>
        </div>
        <div className="cell">
          <div className="row-ic"><MailIcon /><div><div className="h4">Contact us</div><p className="line">Partnerships, press, or a question about any of the brands. One inbox, answered by the founder.</p></div></div>
          <a href={`mailto:${company.email}`} className="btn btn--black">Write to {company.email}<ArrowIcon /></a>
        </div>
        <div className="cell">
          <div className="row-ic"><PhoneIcon /><div><div className="h4">WhatsApp</div><p className="line">Quicker for studio bookings and anything with a date on it.</p></div></div>
          <a href={`https://wa.me/${company.phone.replace(/[^0-9]/g, '')}`} className="btn btn--black" target="_blank" rel="noopener noreferrer">Message <span className="mute" style={{ color: 'rgba(255,255,255,.6)', fontSize: 12, marginLeft: 'auto', marginRight: 8 }}>{company.phone}</span><ArrowIcon /></a>
        </div>
      </section>
    </Shell>
  )
}

// The proof strip under the home hero: checkable numbers, computed from the portfolio so they never drift.
export type FactSource = { status: string; platforms: string; languages?: string }
export type Fact = { value: string; label: string }

const PLATFORMS = ['iOS', 'Android', 'Web'] as const

export function homeFacts(products: readonly FactSource[], since: string): Fact[] {
  const live = products.filter(p => p.status === 'live')
  const platforms = PLATFORMS.filter(name => live.some(p => p.platforms.split('·').map(s => s.trim()).includes(name)))
  const languages = Math.max(0, ...live.map(p => Number(p.languages?.match(/\d+/)?.[0] ?? 0)))
  const facts: Fact[] = [{ value: String(live.length), label: live.length === 1 ? 'app live in the stores' : 'apps live in the stores' }]
  if (platforms.length) facts.push({ value: platforms.join(' · '), label: 'platforms, built in-house' })
  if (languages > 0) facts.push({ value: String(languages), label: 'languages in our most localised app' })
  facts.push({ value: since, label: 'building products since' })
  return facts
}

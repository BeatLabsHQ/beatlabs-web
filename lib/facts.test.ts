import { describe, expect, it } from 'vitest'
import { homeFacts } from './facts'
import { company, products } from '../data/portfolio'

describe('homeFacts', () => {
  it('counts only live apps and keeps the platform order', () => {
    const facts = homeFacts([
      { status: 'live', platforms: 'Android · iOS', languages: '6 languages' },
      { status: 'live', platforms: 'iOS · Web', languages: '17 languages' },
      { status: 'dev', platforms: 'macOS', languages: '40 languages' },
    ], '2017')
    expect(facts).toEqual([
      { value: '2', label: 'apps live in the stores' },
      { value: 'iOS · Android · Web', label: 'platforms, built in-house' },
      { value: '17', label: 'languages in our most localised app' },
      { value: '2017', label: 'building products since' },
    ])
  })
  it('drops the languages fact when no app states one, and says "app" for one', () => {
    const facts = homeFacts([{ status: 'live', platforms: 'iOS' }], '2017')
    expect(facts.map(f => f.label)).toEqual(['app live in the stores', 'platforms, built in-house', 'building products since'])
  })
  it('handles an empty portfolio', () => {
    expect(homeFacts([], '2017')).toEqual([
      { value: '0', label: 'apps live in the stores' },
      { value: '2017', label: 'building products since' },
    ])
  })
  it('matches the real portfolio', () => {
    const facts = homeFacts(products, company.brandSince)
    expect(facts[0].value).toBe(String(products.filter(p => p.status === 'live').length))
    expect(facts.at(-1)?.value).toBe(company.brandSince)
  })
})

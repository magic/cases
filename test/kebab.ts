import type { Test } from '@magic/test'

import cases from '../src/index.js'

export default [
  { fn: cases.kebab('camelCase'), expect: 'camel-case', info: 'kebab can convert from camelCase' },
  {
    fn: cases.kebab('snake_case_extended'),
    expect: 'snake-case-extended',
    info: 'kebab can convert from snake-case',
  },
  {
    fn: cases.kebab('PascalCaseTest'),
    expect: 'pascal-case-test',
    info: 'kebab can convert from PascalCase',
  },
  {
    fn: cases.kebab('single'),
    expect: 'single',
    info: 'kebab does not change single word strings',
  },
  {
    fn: cases.kebab('weirdCased-String'),
    expect: 'weird-cased-string',
    info: 'kebab can convert weird strings',
  },
  {
    fn: cases.kebab('overflowX'),
    expect: 'overflow-x',
    info: 'kebab can convert camelCase strings that end with an upper case character',
  },
  {
    fn: cases.kebab('overflow_x'),
    expect: 'overflow-x',
    info: 'kebab can convert snake_case strings that end with an upper case character',
  },
  {
    fn: cases.kebab('OverflowX'),
    expect: 'overflow-x',
    info: 'kebab can convert PascalCase strings that end with an upper case character',
  },
] satisfies Test[]

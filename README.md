## @magic/cases

convert between camelCase, PascalCase, snake_case, and kebab-case.

[html-docs](https://magic.github.io/cases/)

[![NPM version][npm-image]][npm-url]

[npm-image]: https://img.shields.io/npm/v/@magic/cases.svg
[npm-url]: https://www.npmjs.com/package/@magic/cases

- [install](#install)
- [usage](#usage)
- [changelog](#changelog)

### <a name="install"></a>install

be in a nodejs project.

```bash
npm i --save-dev @magic/cases
```

### <a name="usage"></a>usage

```javascript
import cases from '@magic/cases'

const string = 'some-case-string'

const camelized = cases.camel('some-case-string') // someCaseString

const snaked = cases.snake('some-case-string') // some_case_string

const pascaled = cases.pascal('some-case-string') // SomeCaseString

const kebabed = cases.kebab('some-case-string') // some-case-string

console.log({ camelized, snaked, pascaled, kebabed })
```

#### <a name="changelog"></a>changelog

##### 0.0.1

first commit, four case types work.

##### 0.0.2

add kebabCaps and snakeCaps for KEBAB-CAPS and SNAKE_CAPS

##### 0.0.3

bump required node version to 14.2.0

##### 0.0.4

bump required node version to 14.15.4

##### 0.0.5

FIX: kebabcase handles camelCase strings that end with an uppercase character correctly
(this fixes overflowX in @magic/css)

##### 0.0.6

update dependencies

##### 0.0.7

update dev dependencies

##### 0.0.8

update dependencies

##### 0.0.9

update development dependencies

##### 0.0.10

- update dependencies

##### 0.0.11

- update dependencies

##### 0.0.12

- FIX: longer variables get converted correctly
- update dependencies

##### 0.0.13

- update @magic/test

##### 0.0.14

- update dependencies

##### 0.0.15

- npm run: add tsc, tsc:test, lint and check commands
- move tests to typescript
- update dependencies

##### 0.0.16

- update dependencies

##### 0.0.17

- update dependencies

##### 0.0.18 - unreleased

...

1.1.2-fork.0 / unreleased
=========================

  * Fork of media-typer 1.1.1 (jshttp/media-typer, by Douglas Christopher
    Wilson and contributors) at abedmurrar/media-typer, with the same
    results, the same errors and the same reads
  * Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js`
    (`module.exports` is the same plain object as in 1.1.1, with `format`,
    `parse` and `test` in that order and no `__esModule` marker), and a
    hand-written `index.d.ts` in the shape of `@types/media-typer` 1.1
  * `var` is `const` and `let`. As in 1.1.1, `MediaType` is a function, not
    a class, and `substr` is kept
  * Requires Node.js 22 or newer
  * Tests: 1.1.1's mocha suite on `node:test`, plus a property test against
    media-typer 1.1.1
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
    types, and a tinybench benchmark against 1.1.1
  * Tooling: Biome, TypeScript 7; mocha, nyc and eslint are gone

1.1.0 / 2019-04-24
==================

  * Add `test(string)` function

1.0.2 / 2019-04-19
==================

  * Fix JSDoc comment for `parse` function

1.0.1 / 2018-10-20
==================

  * Remove left over `parameters` property from class

1.0.0 / 2018-10-20
==================

This major release brings the module back to it's RFC 6838 roots. If you want
a module to parse the `Content-Type` or similar HTTP headers, use the
`content-type` module instead.

  * Drop support for Node.js below 0.8
  * Remove parameter handling, which is outside RFC 6838 scope
  * Remove `parse(req)` and `parse(res)` signatures
  * perf: enable strict mode
  * perf: use a class for object creation

0.3.0 / 2014-09-07
==================

  * Support Node.js 0.6
  * Throw error when parameter format invalid on parse

0.2.0 / 2014-06-18
==================

  * Add `typer.format()` to format media types

0.1.0 / 2014-06-17
==================

  * Accept `req` as argument to `parse`
  * Accept `res` as argument to `parse`
  * Parse media type with extra LWS between type and first parameter

0.0.0 / 2014-06-13
==================

  * Initial implementation

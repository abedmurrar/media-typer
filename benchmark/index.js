'use strict'

// The fork against media-typer 1.1.1 on the same calls: operations per second
// for each, and the ratio. Run with `npm run bench`. CI writes the table to
// the job summary. Express's type-is parses and formats each request's
// Content-Type and each type it checks.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('media-typer-1.1.1')

const cases = {
  'parse, type': (m) => m.parse('text/html'),
  'parse, suffix, upper case': (m) => m.parse('APPLICATION/VND.API+JSON'),
  'parse, invalid': (m) => {
    try {
      return m.parse('text/(html)')
    } catch (err) {
      return err.message
    }
  },
  'test, type': (m) => m.test('image/svg+xml'),
  'format, with suffix': (m) => m.format({ type: 'image', subtype: 'svg', suffix: 'xml' })
}

async function main() {
  for (const fn of Object.values(cases)) {
    if (JSON.stringify(fn(fork)) !== JSON.stringify(fn(reference))) {
      throw new Error('different results')
    }
  }

  const rows = []
  for (const [name, fn] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.1.1', () => fn(reference))
    bench.add('fork', () => fn(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 1.1.1 (ops/s) | fork (ops/s) | fork / 1.1.1 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()

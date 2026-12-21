// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other.
import typer = require('..')
import implementation = require('../src/index')

const a: typeof implementation = typer
const b: typeof typer = implementation
const m1: implementation.MediaType = { type: 'text', subtype: 'html' } as typer.MediaType
const m2: typer.MediaType = { type: 'text', subtype: 'html' } as implementation.MediaType
void [a, b, m1, m2]

// what code typed against @types/media-typer writes (Express among it)
const parsed: typer.MediaType = typer.parse('image/svg+xml')
const formatted: string = typer.format({ type: 'image', subtype: 'svg', suffix: 'xml' })
const ok: boolean = typer.test('text/html')
const suffix: string | undefined = parsed.suffix
void [formatted, ok, suffix]

// @ts-expect-error format takes a media type
typer.format('text/html')

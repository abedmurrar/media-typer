// Types for media-typer 1.1.1, in the shape of @types/media-typer 1.1
// (DefinitelyTyped, MIT). test/types.ts checks them against src/index.ts.

/**
 * Parse a media type string
 * @throws TypeError If the given type string is invalid
 */
export function parse(mediaType: string): MediaType
/**
 * Format an object into a media type string.
 * @throws TypeError If any of the given object values are invalid
 */
export function format(mediaTypeDescriptor: MediaType): string

/**
 * Validate a media type string
 */
export function test(mediaType: string): boolean

export interface MediaType {
  /** The type of the media type (always lower case). Example: `image` */
  type: string
  /** The subtype of the media type (always lower case). Example: `svg` */
  subtype: string
  /** The suffix of the media type (always lower case). Example: `xml` */
  suffix?: string | undefined
}

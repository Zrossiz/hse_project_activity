# FAQ

## What numbers are supported?

The app accepts a single numeric literal, not expressions. Supported formats:

- decimal integers and decimals with dot or comma (`0`, `42`, `-3.14`, `2,25`)
- scientific notation (`1e50`, `4e2`)
- binary/octal/hex literals with `0b`, `0o`, `0x` prefixes (fractional parts allowed): `0b1.1`, `0o1.4`, `0x1.8`
- optional `+` or `-` sign and whitespace around the value

Not supported: expressions (`2+2`), fractions (`1/3`), complex input (`2+3i`), units (`10 cm`).

## Can I use a comma as a decimal separator?

Yes. A comma is automatically converted to a dot.

## Why do negative values require Complex mode?

A real square root is undefined for negative numbers. Complex mode uses `i`.

## What is the maximum precision?

The app clamps precision to 5-200 significant digits.

## Where are the locale files stored?

In development: `app/locales/`. You can also import JSON via the UI.

## Can I add a language without restarting?

Yes. Use "Import language JSON" -- the new language appears in the list and becomes available immediately.

## Where should I post questions or requests?

Please use GitHub Issues -- it is the main feedback channel and acts as the project forum.

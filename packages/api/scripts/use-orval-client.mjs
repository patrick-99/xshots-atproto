// Runs after `lex gen-api`. The generated client extends XrpcClient; this fork
// sends its requests through OrvalClient instead. Usage: use-orval-client.mjs [file]
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const file =
  process.argv[2] ??
  fileURLToPath(new URL('../src/client/index.ts', import.meta.url))

let code = readFileSync(file, 'utf8')

const replaceOnce = (from, to) => {
  if (code.split(from).length !== 2) {
    throw new Error(`${file}: expected exactly one occurrence of:\n${from}`)
  }
  code = code.replace(from, () => to)
}

replaceOnce('  XrpcClient,\n', '')
// Added just before the first type re-export.
const firstExport = code.indexOf('\nexport * as ')
if (firstExport === -1) throw new Error(`${file}: no type re-export found`)
code =
  code.slice(0, firstExport) +
  `import { OrvalClient } from '../orval-client.js'
import { buildBaseUrl } from '../build-base-url.js'
` +
  code.slice(firstExport)

replaceOnce(
  '    super(options, schemas)\n',
  `    const serviceUrl = buildBaseUrl(options)
    super(options, schemas, serviceUrl)
`,
)
code = code.replace(/\bXrpcClient\b/g, 'OrvalClient')

writeFileSync(file, code)

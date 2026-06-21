import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { siteImageManifest } from './site-image-manifest.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')
const apiKeyFile = 'C:/Users/gan/.capyai-image2/capyai-image2.env'
const endpoint = 'https://image2.capyai.cc/api/v1/images/generate'

const resolveProjectPath = (relativePath) => path.join(projectRoot, relativePath)

const ensureDirectoryForFile = async (filePath) => {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
}

const downloadToFile = async (url, filePath) => {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Failed to download image: ${response.status} ${response.statusText}`)
  }

  const arrayBuffer = await response.arrayBuffer()
  await fs.writeFile(filePath, Buffer.from(arrayBuffer))
}

const readApiKey = async () => {
  if (process.env.CAPYAI_API_KEY) {
    return process.env.CAPYAI_API_KEY.trim()
  }

  const envText = await fs.readFile(apiKeyFile, 'utf8')
  const match = envText.match(/CAPYAI_API_KEY=(.+)/)

  if (!match) {
    throw new Error('CAPYAI_API_KEY not found in saved config')
  }

  return match[1].trim()
}

const createOne = async (apiKey, item) => {
  const absoluteFile = resolveProjectPath(item.filePath)

  try {
    await fs.access(absoluteFile)
    return {
      ...item,
      image: `/${item.filePath.replace(/^public[\\/]/, '').replace(/\\/g, '/')}`,
      status: 'skipped',
    }
  } catch {
    // Continue generation when the file does not exist.
  }

  await ensureDirectoryForFile(absoluteFile)

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: item.prompt,
      size: '1024x1024',
      aspectRatio:
        item.imageSize === 'landscape_16_9'
          ? '16:9'
          : item.imageSize === 'landscape_4_3'
            ? '4:3'
            : item.imageSize === 'portrait_4_3'
              ? '3:4'
              : '1:1',
      resolution: 'base',
      quality: 'low',
      detailLevel: 'low',
      count: 1,
      randomness: 'medium',
      usageChannel: 'skill',
      rawPrompt: false,
      wait: true,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Generation failed for ${item.id}: ${response.status} ${errorText}`)
  }

  const payload = await response.json()

  if (payload.status !== 'completed' || !payload.outputs?.[0]) {
    throw new Error(`Generation incomplete for ${item.id}: ${JSON.stringify(payload)}`)
  }

  await downloadToFile(payload.outputs[0], absoluteFile)

  return {
    ...item,
    image: `/${item.filePath.replace(/^public[\\/]/, '').replace(/\\/g, '/')}`,
    generationId: payload.generationId,
    creditCost: payload.creditCost,
    remainingCredits: payload.remainingCredits,
    status: 'generated',
  }
}

const main = async () => {
  const apiKey = await readApiKey()
  const results = []

  for (const item of siteImageManifest) {
    console.log(`Processing ${item.kind}/${item.id} ...`)

    try {
      const result = await createOne(apiKey, item)
      results.push(result)
      console.log(JSON.stringify(result))
    } catch (error) {
      const failure = {
        ...item,
        image: `/${item.filePath.replace(/^public[\\/]/, '').replace(/\\/g, '/')}`,
        status: 'failed',
        error: String(error),
      }
      results.push(failure)
      console.error(JSON.stringify(failure))
    }
  }

  const outputFile = resolveProjectPath('public/site-image-results.json')
  await ensureDirectoryForFile(outputFile)
  await fs.writeFile(outputFile, JSON.stringify(results, null, 2), 'utf8')
  console.log(`Saved results to ${outputFile}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

import { describe, expect, it } from 'vitest'
import { AtpAgent, BlobRef } from './index.js'

const CID = 'bafkreigh2akiscaildcqabsyg3dfr6chu3fgpregiymsck7e7aqa4s52zy'

describe('OrvalClient', () => {
  const setup = (respond: () => Response) => {
    const requests: Headers[] = []
    const agent = new AtpAgent({
      service: 'http://localhost',
      fetch: async (_input, init) => {
        requests.push(new Headers(init?.headers))
        return respond()
      },
    })
    return { agent, requests }
  }

  const uploadResponse = () =>
    Response.json({
      blob: {
        $type: 'blob',
        ref: { $link: CID },
        mimeType: 'image/png',
        size: 3,
      },
    })

  it('decodes the uploadBlob response into a BlobRef', async () => {
    const { agent } = setup(uploadResponse)
    const { data } = await agent.uploadBlob(new Uint8Array([1, 2, 3]))
    expect(data.blob).toBeInstanceOf(BlobRef)
    expect(data.blob.ref.toString()).toBe(CID)
  })

  it('sends per-call headers and encoding on procedures', async () => {
    const { agent, requests } = setup(uploadResponse)
    await agent.uploadBlob(new Uint8Array([1, 2, 3]), {
      encoding: 'image/png',
      headers: { authorization: 'Bearer token' },
    })
    expect(requests[0]?.get('authorization')).toBe('Bearer token')
    expect(requests[0]?.get('content-type')).toBe('image/png')
  })

  it('keeps the default content type without encoding', async () => {
    const { agent, requests } = setup(uploadResponse)
    await agent.uploadBlob(new Uint8Array([1, 2, 3]))
    expect(requests[0]?.get('content-type')).toBe('application/octet-stream')
  })

  it('leaves binary responses untouched', async () => {
    const { agent } = setup(
      () =>
        new Response(new Uint8Array([1, 2, 3]), {
          headers: { 'content-type': 'image/png' },
        }),
    )
    const { data } = await agent.com.atproto.sync.getBlob({
      did: 'did:web:example.com',
      cid: CID,
    })
    expect([...new Uint8Array(data as unknown as ArrayBuffer)]).toEqual([1, 2, 3])
  })
})

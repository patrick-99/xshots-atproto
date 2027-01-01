import { type Mock, describe, expect, it, vi } from 'vitest'
import { AtpAgent, type AuthAdapter } from './index.js'

const user = {
  did: 'did:local:alice',
  handle: 'alice.test',
  email: 'alice@test.com',
  emailVerified: true,
}

type Mocks = { [K in keyof AuthAdapter]: Mock<AuthAdapter[K]> }

const setup = (overrides: Partial<Mocks> = {}) => {
  const authAdapter: Mocks = {
    signIn: vi.fn(async () => ({ user })),
    signUp: vi.fn(async () => ({ user })),
    signOut: vi.fn(async () => {}),
    getSession: vi.fn(async () => ({ user })),
    fetch: vi.fn<AuthAdapter['fetch']>(async () =>
      Response.json({ did: user.did, handle: user.handle }),
    ),
    ...overrides,
  }
  const events: string[] = []
  const agent = new AtpAgent({
    service: 'https://api.test',
    authAdapter,
    persistSession: (event) => void events.push(event),
  })
  return { agent, authAdapter, events }
}

describe('AuthAdapter sessions', () => {
  it('signs in with the identifier and sends requests through the adapter', async () => {
    const { agent, authAdapter, events } = setup()
    await agent.login({ identifier: 'alice.test', password: 'pw' })

    expect(authAdapter.signIn).toHaveBeenCalledWith({
      email: 'alice.test',
      password: 'pw',
    })
    expect(agent.session).toMatchObject({
      did: user.did,
      handle: user.handle,
      emailConfirmed: true,
    })
    expect(events).toEqual(['create'])

    await agent.com.atproto.server.getSession()
    expect(authAdapter.fetch).toHaveBeenCalledWith(
      'https://api.test/com.atproto.server.getSession',
      expect.anything(),
    )
  })

  it('creates an account, or reports the failure', async () => {
    const input = { handle: user.handle, email: user.email, password: 'pw' }
    const ok = setup()
    await ok.agent.createAccount(input)
    expect(ok.agent.did).toBe(user.did)

    const ko = setup({ signUp: vi.fn().mockRejectedValue(new Error('taken')) })
    await expect(ko.agent.createAccount(input)).rejects.toThrow('taken')
    expect(ko.agent.hasSession).toBe(false)
    expect(ko.events).toEqual(['create-failed'])
  })

  it('resumes a session, and expires it when the adapter has none', async () => {
    const stored = {
      did: user.did,
      handle: user.handle,
      accessJwt: '',
      refreshJwt: '',
      active: true,
    }
    const ok = setup()
    await ok.agent.resumeSession(stored)
    expect(ok.agent.session?.handle).toBe(user.handle)

    const ko = setup({ getSession: vi.fn(async () => undefined) })
    await expect(ko.agent.resumeSession(stored)).rejects.toThrow('expired')
    expect(ko.events).toEqual(['expired'])
  })

  it('keeps the account status given by the adapter', async () => {
    const takendown = { user, active: false, status: 'takendown' }
    const { agent, authAdapter } = setup({
      signIn: vi.fn(async () => takendown),
    })
    await agent.login({ identifier: user.email, password: 'pw' })
    expect(agent.session).toMatchObject({ active: false, status: 'takendown' })

    // Restored since: the next resume clears it.
    await agent.resumeSession(agent.session!)
    expect(agent.session?.active).toBe(true)
    expect(agent.session?.status).toBeUndefined()

    authAdapter.getSession.mockResolvedValueOnce(takendown)
    await agent.resumeSession(agent.session!)
    expect(agent.session?.status).toBe('takendown')
  })

  it('drops the session on a 401 and on logout', async () => {
    const { agent, authAdapter, events } = setup()
    await agent.login({ identifier: user.email, password: 'pw' })
    authAdapter.fetch.mockResolvedValueOnce(
      Response.json({ error: 'AuthenticationRequired' }, { status: 401 }),
    )
    await expect(agent.com.atproto.server.getSession()).rejects.toThrow()
    expect(agent.hasSession).toBe(false)

    await agent.login({ identifier: user.email, password: 'pw' })
    await agent.logout()
    expect(authAdapter.signOut).toHaveBeenCalledOnce()
    expect(events).toEqual(['create', 'expired', 'create', 'expired'])
  })
})

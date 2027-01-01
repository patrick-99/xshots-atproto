import { Agent } from './agent.js'
import {
  type ComAtprotoServerCreateAccount,
  type ComAtprotoServerCreateSession,
  type ComAtprotoServerGetSession,
  type ComAtprotoServerRefreshSession,
} from './client/index.js'
import { OrvalClient } from './orval-client.js'
import type { SessionManager } from './session-manager.js'
import type {
  AtpAgentLoginOpts,
  AtpPersistSessionHandler,
  AtpSessionData,
} from './types.js'
export interface AtpAgentOptions {
  service: string | URL;
  fetch?: typeof globalThis.fetch;
  persistSession?: AtpPersistSessionHandler;
  headers?: Headers;
  authAdapter?: AuthAdapter;
}

/**
 * A wrapper around the {@link Agent} class that uses credential based session
 * management. This class also exposes most of the session management methods
 * directly.
 *
 * This class will be deprecated in the near future. Use {@link Agent} directly
 * with a {@link CredentialSession} instead:
 *
 *  ```ts
 *  const session = new CredentialSession({
 *    service: new URL('https://example.com'),
 *  })
 *
 *  const agent = new Agent(session)
 *  ```
 */
export class AtpAgent extends Agent {
  readonly sessionManager: CredentialSession

  constructor(options: AtpAgentOptions | CredentialSession) {
    const sessionManager =
      options instanceof CredentialSession
        ? options
        : new CredentialSession(
            new URL(options.service),
            options.fetch,
            options.persistSession,
            options.authAdapter,
          )

    super(sessionManager)

    // This assignment is already being done in the super constructor, but we
    // need to do it here to make TypeScript happy.
    this.sessionManager = sessionManager

    if (!(options instanceof CredentialSession) && options.headers) {
      for (const [key, value] of options.headers) {
        this.setHeader(key, value as string)
      }
    }
  }

  clone(): AtpAgent {
    return this.copyInto(new AtpAgent(this.sessionManager))
  }

  get session() {
    return this.sessionManager.session
  }

  get hasSession() {
    return this.sessionManager.hasSession
  }

  get serviceUrl() {
    return this.sessionManager.serviceUrl
  }

  get pdsUrl() {
    return this.sessionManager.pdsUrl
  }

  get dispatchUrl() {
    return this.sessionManager.dispatchUrl
  }

  /** @deprecated use {@link serviceUrl} instead */
  get service() {
    return this.serviceUrl
  }

  get persistSession() {
    throw new Error(
      'Cannot set persistSession directly. "persistSession" is defined through the constructor and will be invoked automatically when session data changes.',
    )
  }

  set persistSession(v: unknown) {
    throw new Error(
      'Cannot set persistSession directly. "persistSession" must be defined in the constructor and can no longer be changed.',
    )
  }

  /** @deprecated use {@link AtpAgent.serviceUrl} instead */
  getServiceUrl() {
    return this.serviceUrl
  }

  async resumeSession(
    session: AtpSessionData,
  ): Promise<ComAtprotoServerGetSession.Response> {
    return this.sessionManager.resumeSession(session)
  }

  async createAccount(
    data: ComAtprotoServerCreateAccount.InputSchema,
    opts?: ComAtprotoServerCreateAccount.CallOptions,
  ): Promise<ComAtprotoServerCreateAccount.Response> {
    return this.sessionManager.createAccount(data, opts)
  }

  async login(
    opts: AtpAgentLoginOpts,
  ): Promise<ComAtprotoServerCreateSession.Response> {
    return this.sessionManager.login(opts)
  }

  async logout(): Promise<void> {
    return this.sessionManager.logout()
  }
}

interface BetterAuthSignUpInput {
  readonly email: string;
  readonly password: string;
  readonly name: string;
  readonly handle: string;
}

export interface AuthUserSession {
  readonly user: {
    readonly did: string;
    readonly handle: string;
    readonly email?: string;
    readonly emailVerified?: boolean;
  };
  /** False when the account is not usable, see `status`. Defaults to true. */
  readonly active?: boolean;
  /** Why the account is not active, e.g. `takendown`. */
  readonly status?: string;
}

export interface AuthAdapter {
  signIn(input: {
    email: string;
    password: string;
  }): Promise<AuthUserSession>;

  signUp(input: {
    email: string;
    password: string;
    name: string;
    handle: string;
  }): Promise<AuthUserSession>;

  signOut(): Promise<void>;

  getSession():
    Promise<AuthUserSession | undefined>;

  fetch(
    input: string | URL,
    init?: RequestInit,
  ): Promise<Response>;
}

export interface CredentialSessionOptions {
  readonly serviceUrl: URL;
  readonly fetch?: typeof globalThis.fetch;
  readonly persistSession?: AtpPersistSessionHandler;
  readonly authAdapter: AuthAdapter;
}

/**
 * Credentials (username / password) based session manager. Instances of this
 * class will typically be used as the session manager for an {@link AtpAgent}.
 * They can also be used with an {@link OrvalClient}, if you want to use you
 * own Lexicons.
 */
export class CredentialSession implements SessionManager {
  public pdsUrl?: URL; // The PDS URL, driven by the did doc
  public session?: AtpSessionData;
  public refreshSessionPromise?: Promise<ComAtprotoServerRefreshSession.Response>;

  constructor(
    public readonly serviceUrl: URL,
    public fetch = globalThis.fetch,
    protected readonly persistSession?: AtpPersistSessionHandler,
    protected readonly authAdapter?: AuthAdapter,
  ) {}

  get did(): string | undefined {
    return this.session?.did;
  }

  get dispatchUrl(): URL {
    return this.pdsUrl ?? this.serviceUrl;
  }

  get hasSession(): boolean {
    return this.session !== undefined;
  }

  setFetch(fetchImpl?: typeof globalThis.fetch): void {
    this.fetch = fetchImpl ?? globalThis.fetch;
  }

  async fetchHandler(
    url: string,
    init?: RequestInit,
  ): Promise<Response> {
    const response =
      this.authAdapter !== undefined
        ? await this.authAdapter.fetch(
            url,
            init,
          )
        : await this.fetch(
            url,
            init,
          );

    if (
      response.status === 401 &&
      this.session !== undefined
    ) {
      this.session = undefined;

      await this.persistSession?.(
        "expired",
        undefined,
      );
    }

    return response;
  }

  async resumeSession(_session: AtpSessionData): Promise<ComAtprotoServerGetSession.Response> {
    if (this.authAdapter === undefined) {
      throw new Error(
        "Cannot resume session : no AuthAdapter configured",
      );
    }
    const authSession = await this.authAdapter.getSession();
    if (authSession === undefined) {
      this.session = undefined;

      await this.persistSession?.(
        "expired",
        undefined,
      );

      throw new Error(
        "Authentication session has expired",
      );
    }

    const session = this.toAtpSessionData(authSession);
    this.session = session;

    return {
      success: true,
      headers: {},
      data: session,
    };
  }

  private toBetterAuthSignUp(data: ComAtprotoServerCreateAccount.InputSchema): BetterAuthSignUpInput {
    if (data.email === undefined) {
      throw new Error(
        "Email is required to create an account",
      );
    }
    if (data.password === undefined) {
      throw new Error(
        "Password is required to create an account",
      );
    }

    return {
      email: data.email,
      password: data.password,
      name: data.handle,
      handle: data.handle,
    };
  }

  private toAtpSessionData(auth: AuthUserSession): AtpSessionData {
    return {
      did: auth.user.did,
      handle: auth.user.handle,

      ...(auth.user.email !== undefined
        ? {
            email: auth.user.email,
          }
        : {}),

      ...(auth.user.emailVerified !== undefined
        ? {
            emailConfirmed:
              auth.user.emailVerified,
          }
        : {}),

      // Legacy AtpSessionData fields.
      // Authentication is managed by Better Auth.
      accessJwt: "",
      refreshJwt: "",

      active: auth.active ?? true,
      ...(auth.status !== undefined ? { status: auth.status } : {}),
    };
  }

  async createAccount(
    data: ComAtprotoServerCreateAccount.InputSchema,
    _opts?: ComAtprotoServerCreateAccount.CallOptions,
  ): Promise<ComAtprotoServerCreateAccount.Response> {
    if (this.authAdapter === undefined) {
      throw new Error(
        "Cannot create account : no AuthAdapter configured",
      );
    }

    const input = this.toBetterAuthSignUp(data);
    let authSession:AuthUserSession;
    try {
      authSession = await this.authAdapter.signUp(input);
    } catch (error) {
      await this.persistSession?.(
        "create-failed",
        undefined,
      );

      throw error;
    }

    const session =
      this.toAtpSessionData(
        authSession,
      );

    this.session = session;

    await this.persistSession?.(
      "create",
      session,
    );

    return {
      success: true,
      headers: {},
      data: session,
    };
  }

  async login(opts: AtpAgentLoginOpts): Promise<ComAtprotoServerCreateSession.Response> {
    if (this.authAdapter === undefined) {
      throw new Error(
        "Cannot login : no AuthAdapter configured",
      );
    }

    const auth =
      await this.authAdapter.signIn({
        email: opts.identifier,
        password: opts.password,
      });

    const session = this.toAtpSessionData(auth);
    this.session = session;

    await this.persistSession?.(
      "create",
      session,
    );

    return {
      success: true,
      headers: {},
      data: session,
    };
  }

  async logout(): Promise<void> {
    if (this.authAdapter === undefined) {
      throw new Error(
        "Cannot logout : no AuthAdapter configured",
      );
    }
    await this.authAdapter.signOut();
    this.session = undefined;
    await this.persistSession?.(
      "expired",
      undefined,
    );
  }

  async refreshSession(): Promise<ComAtprotoServerRefreshSession.Response> {
    if (this.session === undefined) {
      throw new Error(
        "Cannot refresh an empty session",
      );
    }

    return {
      success: true,
      headers: {},
      data: this.session,
    };
  }
}

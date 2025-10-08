import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from './schema';

const baseURL = 'https://musicfun.it-incubator.app/api/1.0/';

const apiKey = '8c6f6767-b626-470a-83f0-1e0960c51e55';

let refreshPromise: Promise<void> | null = null;

const makeRefreshTokenRequest = () => {
  if (!refreshPromise) {
    refreshPromise = (async (): Promise<void> => {
      const refreshToken = localStorage.getItem('music-refresh-token');

      if (!refreshToken) throw new Error('No refresh token found');

      const response = await fetch(`${baseURL}auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-KEY': apiKey,
        },
        body: JSON.stringify({
          refreshToken,
        }),
      });

      if (!response.ok) {
        localStorage.removeItem('music-access-token');
        localStorage.removeItem('music-refresh-token');

        throw new Error('Failed to refresh token');
      }

      const data = await response.json();

      localStorage.setItem('music-access-token', data.accessToken);
      localStorage.setItem('music-refresh-token', data.refreshToken);
    })();

    refreshPromise.finally(() => {
      refreshPromise = null;
    });

    return refreshPromise;
  }
};

const myMiddleware: Middleware = {
  async onRequest({ request }) {
    const accessToken = localStorage.getItem('music-access-token');

    if (accessToken) {
      request.headers.set('Authorization', `Bearer ${accessToken}`);
    }

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    request._retryRequest = request.clone();

    return request;
  },

  async onResponse({ response, request }) {
    if (response.ok) return response;

    if (!response.ok && response.status !== 401) {
      throw new Error(`${response.url}: ${response.status} ${response.statusText}`);
    }

    try {
      await makeRefreshTokenRequest();

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      const originRequest: Request = request._retryRequest;

      const retryRequest = new Request(originRequest, {
        headers: new Headers(originRequest.headers),
      });

      retryRequest.headers.set(
        'Authorization',
        `Bearer ${localStorage.getItem('music-access-token')}`
      );

      return fetch(retryRequest);
    } catch {
      return response;
    }
  },
};

export const client = createClient<paths>({
  baseUrl: baseURL,
  headers: {
    'api-key': apiKey,
  },
});

client.use(myMiddleware);

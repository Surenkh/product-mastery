interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
}

const SPA_ROUTES = new Set(['/pricing', '/reset-password']);

function notFound(pathname: string, request: Request): Response {
  const wantsJson =
    pathname.startsWith('/.well-known/') ||
    pathname.endsWith('.json') ||
    (request.headers.get('accept') || '').includes('application/json');

  return new Response(
    wantsJson ? JSON.stringify({ error: 'not_found' }) : 'Not Found',
    {
      status: 404,
      headers: {
        'Content-Type': wantsJson
          ? 'application/json; charset=utf-8'
          : 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );
}

async function fetchAsset(
  request: Request,
  env: Env,
  targetPathname: string
): Promise<Response> {
  const assetUrl = new URL(request.url);
  assetUrl.pathname = targetPathname;
  const assetRequest = new Request(assetUrl.toString(), {
    method: request.method,
    headers: request.headers,
  });
  return env.ASSETS.fetch(assetRequest);
}

function withUtf8TextType(response: Response, pathname: string): Response {
  if (!pathname.endsWith('.txt') || response.status === 304) return response;
  const headers = new Headers(response.headers);
  headers.set('Content-Type', 'text/plain; charset=utf-8');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function isFound(response: Response): boolean {
  return response.status !== 404 && response.status !== 410;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    // These are capability/agent-discovery probes, not application routes. A 200
    // HTML fallback for a missing manifest is a soft-404 and fails ARD clients.
    if (pathname === '/.well-known' || pathname.startsWith('/.well-known/')) {
      return notFound(pathname, request);
    }

    // Root, static files, and generated SEO pages.
    const direct = await fetchAsset(
      request,
      env,
      pathname === '/' ? '/index.html' : pathname
    );
    if (isFound(direct)) {
      return withUtf8TextType(direct, pathname);
    }

    // Directory pages (/product-course/, /lessons/*, /ai-courses/*).
    const directoryTarget = pathname.endsWith('/')
      ? `${pathname}index.html`
      : `${pathname}/index.html`;
    const directoryIndex = await fetchAsset(request, env, directoryTarget);
    if (isFound(directoryIndex) && directoryIndex.status < 400) {
      if (pathname.endsWith('/')) {
        return withUtf8TextType(directoryIndex, directoryTarget);
      }
      const redirectUrl = new URL(url.toString());
      redirectUrl.pathname = `${pathname}/`;
      return Response.redirect(redirectUrl.toString(), 308);
    }

    // Known app-only routes get the React shell. Every other unknown route is a
    // real 404 so crawlers and well-known probes do not see an HTML soft-404.
    const normalizedPath =
      pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    if (SPA_ROUTES.has(normalizedPath)) {
      const indexResponse = await fetchAsset(request, env, '/index.html');
      if (isFound(indexResponse)) return indexResponse;
    }

    return notFound(pathname, request);
  },
};

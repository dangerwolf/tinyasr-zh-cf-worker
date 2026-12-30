// Serves the static site and adds cross-origin-isolation headers so the page
// can use SharedArrayBuffer + multi-threaded WebAssembly (up to 4 threads).
// Without these headers it still works, single-threaded. Audio never reaches
// this Worker: recognition runs entirely in the visitor's browser.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
    headers.set("Cross-Origin-Embedder-Policy", "require-corp");
    headers.set("Cross-Origin-Resource-Policy", "same-origin");
    const path = new URL(request.url).pathname;
    if (/\.(wasm|gz|part\d)$/.test(path)) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};

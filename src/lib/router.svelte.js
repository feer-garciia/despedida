export const router = $state({
  path: '/acceso',
  params: {},
});

export function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/acceso';
  const [pathPart, queryPart] = raw.split('?');

  const params = {};
  if (queryPart) {
    for (const [k, v] of new URLSearchParams(queryPart).entries()) {
      params[k] = v;
    }
  }

  return {
    path: pathPart.startsWith('/') ? pathPart : `/${pathPart}`,
    params,
  };
}

export function navigate(path) {
  window.location.hash = path;
}

export function initRouter() {
  const apply = () => {
    const parsed = parseHash();
    router.path = parsed.path;
    router.params = parsed.params;
  };

  apply();
  window.addEventListener('hashchange', apply);
}
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

/**
 * Resolve backend /uploads/... image paths against API_BASE_URL,
 * while preserving local Next.js public paths (/projects/...) and full URLs.
 */
export function resolveAssetUrl(pathOrUrl) {
  if (!pathOrUrl) return '';
  if (
    pathOrUrl.startsWith('data:') ||
    pathOrUrl.startsWith('http://') ||
    pathOrUrl.startsWith('https://')
  ) {
    return pathOrUrl;
  }
  if (pathOrUrl.startsWith('/uploads/')) {
    return `${API_BASE_URL}${pathOrUrl}`;
  }
  return pathOrUrl;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData) && options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Server Down. Please try again later.');
  }

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.success === false) {
    if (response.status >= 502) {
      throw new Error('Server Down. Please try again later.');
    }
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }

  return payload;
}

export const portfolioApi = {
  getServices: () => request('/api/services'),
  getProjects: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.search && params.search.trim()) qs.set('search', params.search.trim());
    const query = qs.toString();
    return request(`/api/projects${query ? `?${query}` : ''}`);
  },
  getBlogs: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== '') {
        qs.set(k, v);
      }
    });
    const query = qs.toString();
    return request(`/api/blogs${query ? `?${query}` : ''}`);
  },
  getBlogBySlug: (slug) => request(`/api/blogs/${encodeURIComponent(slug)}`),
  submitContact: (data) =>
    request('/api/contacts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  bookDemo: (data) =>
    request('/api/demos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getReviews: (reviewerType) => {
    const qs =
      reviewerType && reviewerType !== 'All'
        ? `?reviewerType=${encodeURIComponent(reviewerType)}`
        : '';
    return request(`/api/reviews${qs}`);
  },
  submitReview: (data) =>
    request('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

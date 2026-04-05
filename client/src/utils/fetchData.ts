const BASE_URL = 'http://localhost:5000';

interface FetchOptions extends RequestInit {
  requireAuth?: boolean;
}

export const fetchData = async (endpoint: string, options: FetchOptions = {}) => {
  const { requireAuth = true, ...rest } = options;
  const url = `${BASE_URL}${endpoint}`;

  const headers = new Headers(rest.headers || {});
  headers.set('Content-Type', 'application/json');

  if (requireAuth) {
    const token = localStorage.getItem('accessToken');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(url, {
    ...rest,
    headers,
  });

  if (response.status === 401 && requireAuth) {
    // Handle token expiration/refresh logic
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      if (refreshResponse.ok) {
        const { accessToken, refreshToken: newRefreshToken } = await refreshResponse.json();
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', newRefreshToken);
        
        // Retry the original request
        headers.set('Authorization', `Bearer ${accessToken}`);
        const retryResponse = await fetch(url, { ...rest, headers });
        if (!retryResponse.ok) {
          throw new Error('Failed after refresh');
        }
        return retryResponse.json();
      } else {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    } else {
      window.location.href = '/login';
    }
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || 'Something went wrong');
  }

  return response.json();
};

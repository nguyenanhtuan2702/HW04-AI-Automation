/**
 * Small EShop API client shared by the specs for test setup and state checks.
 *
 * It uses Node's fetch, outside the browser and Playwright's request fixture,
 * so credentials sent here never appear in traces or HTML reports.
 */
export const API = process.env.API_BASE_URL || 'http://localhost:3000';

async function postJson(path, body, token) {
  return fetch(`${API}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(body)
  });
}

/** Log in and return the JWT; throws if the login is refused. */
export async function apiLogin(email, password) {
  const res = await postJson('/api/login', { email, password });
  if (!res.ok) throw new Error(`Login failed for ${email}: HTTP ${res.status}`);
  return (await res.json()).token;
}

/** Log in with ADMIN_EMAIL / ADMIN_PASSWORD from automation/.env. */
export async function adminLogin() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in automation/.env');
  return apiLogin(ADMIN_EMAIL, ADMIN_PASSWORD);
}

/** Register a user ({ name, email, password }); throws unless the API accepts it. */
export async function registerUser(user) {
  const res = await postJson('/api/register', user);
  if (!res.ok) throw new Error(`Test-user setup failed for ${user.email}: HTTP ${res.status} ${await res.text()}`);
}

/** POST /api/admin/coupons with the given token; returns the raw Response. */
export async function createCoupon(token, coupon) {
  return postJson('/api/admin/coupons', coupon, token);
}

/** DELETE /api/admin/coupons/:id with the given token; returns the raw Response. */
export async function deleteCoupon(token, id) {
  return fetch(`${API}/api/admin/coupons/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}

/** All coupons as the admin list sees them. */
export async function listCoupons(token) {
  const res = await fetch(`${API}/api/coupons`, { headers: { Authorization: `Bearer ${token}` } });
  return res.json();
}

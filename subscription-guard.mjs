// Reusable Server-Side SaaS Subscription Guard (Drop-in Middleware for Any Studio App)
// Because this runs ONLY on your private cloud server (Render/Railway/Fly),
// nobody can bypass it in the browser or steal your backend logic when they stop paying.

export async function verifyActiveSubscription({ studioBillingUrl, sessionToken, requiredAppId }) {
  if (!sessionToken) {
    return { allowed: false, status: 401, reason: 'Please sign in with an active subscription.' };
  }
  try {
    const res = await fetch(`${studioBillingUrl}/api/license/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionToken, appId: requiredAppId })
    });
    const data = await res.json();
    if (!res.ok || !data.allowed) {
      return {
        allowed: false,
        status: res.status || 402,
        reason: data.reason || 'Subscription inactive or app not included in your bundle.'
      };
    }
    return { allowed: true, subscriber: data.subscriber };
  } catch (err) {
    return { allowed: false, status: 503, reason: 'Billing verification service temporarily unreachable.' };
  }
}

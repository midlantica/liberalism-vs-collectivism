// The /stats HTML lives in server/assets/stats/ (bundled by Nitro), so it can be edited as plain HTML.

const cache = {}

async function asset(name) {
  if (!cache[name] || import.meta.dev) {
    const raw = await useStorage('assets:server').getItemRaw(`stats/${name}`)
    cache[name] =
      typeof raw === 'string' ? raw : Buffer.from(raw).toString('utf8')
  }
  return cache[name]
}

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[c]
  )

export async function loginPage(message = '', disabled = false) {
  const html = await asset('login.html')
  return html
    .replace(
      '<!--MESSAGE-->',
      message
        ? `<p class="message" role="alert">${escapeHtml(message)}</p>`
        : ''
    )
    .replaceAll('<!--DISABLED-->', disabled ? 'disabled' : '')
}

export function dashboardPage() {
  return asset('dashboard.html')
}

const storePath = '/th/user/baankhongkwan'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/') {
      return Response.redirect(new URL(storePath, url), 302)
    }

    const pages = new Map([
      [storePath, '/storefront'],
      [`${storePath}/products/fabric-notebook`, '/product'],
      [`${storePath}/products/embroidered-tote`, '/product'],
    ])

    const assetPath = pages.get(url.pathname)
    if (assetPath) {
      return env.ASSETS.fetch(new Request(new URL(assetPath, url), request))
    }

    return env.ASSETS.fetch(request)
  },
}

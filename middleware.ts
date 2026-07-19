// Admin auth gating is provided by the CMS package.
export { cmsAuthMiddleware as middleware } from '@tokoqu/cms/middleware'

export const config = {
  matcher: ['/admin/:path*'],
}

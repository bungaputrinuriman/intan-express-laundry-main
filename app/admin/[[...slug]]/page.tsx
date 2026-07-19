import { CmsRouter } from '@tokoqu/cms'
import { siteConfig } from '@/config/site.config'

/**
 * Catch-all that delegates every /admin route to the CMS package. We forward the
 * client's commerce mode (from site.config); adding/removing admin pages happens
 * entirely in @tokoqu/cms.
 */
export default async function AdminPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params
  return <CmsRouter slug={slug} capabilities={{ commerceMode: siteConfig.commerceMode }} />
}

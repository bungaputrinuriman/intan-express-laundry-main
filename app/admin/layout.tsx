// Admin layout is provided by the CMS package; we only forward this client's
// commerce mode (read from site.config) so the CMS can switch order/settings UI.
import { AdminLayout } from '@tokoqu/cms'
import { siteConfig } from '@/config/site.config'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AdminLayout
      capabilities={{ commerceMode: siteConfig.commerceMode }}
      businessName={siteConfig.businessName}
    >
      {children}
    </AdminLayout>
  )
}

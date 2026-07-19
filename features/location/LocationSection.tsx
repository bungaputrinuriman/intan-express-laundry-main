import { LuMapPin, LuExternalLink, LuClock } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '@/config/site.config'

export function LocationSection() {
  return (
    <section
      id="location"
      className="mt-16 scroll-mt-20 rounded-3xl overflow-hidden bg-gradient-to-b from-[#F0FDFA] to-white border border-[#99F6E4]/50 shadow-md"
    >
      <div className="px-5 py-8 md:px-8 md:py-10">
        
        <div className="text-center mb-8">
          <h2 className="font-display text-[#042F2E] text-2xl md:text-3xl font-black tracking-tight">
            Kunjungi &amp; Hubungi Kami
          </h2>
          <p className="text-[#0D9488] text-xs sm:text-sm mt-1.5 max-w-md mx-auto font-medium">
            Datang langsung ke toko atau chat kami lewat WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="relative rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shadow-sm h-64 md:h-auto min-h-[320px] group">
            {siteConfig.mapsEmbedUrl ? (
              <iframe
                src={siteConfig.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
                title={`Peta lokasi ${siteConfig.businessName}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#F0FDFA]">
                <div className="text-center">
                  <LuMapPin className="mx-auto h-12 w-12 text-[#0D9488]" />
                  <p className="mt-2 text-sm text-[#0D9488] font-medium">Lokasi toko</p>
                </div>
              </div>
            )}
            
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#042F2E] hover:bg-[#0D9488] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-2 border border-white/10"
            >
              <LuExternalLink className="h-3.5 w-3.5" />
              Buka di Google Maps
            </a>
          </div>

          <div className="flex flex-col gap-4">
            
            <div className="bg-white rounded-xl p-4 border border-[#99F6E4]/30 shadow-sm hover:border-[#0D9488]/40 transition-all duration-300">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#E6FFFA] rounded-xl flex items-center justify-center flex-shrink-0 border border-[#99F6E4]/40">
                  <LuMapPin className="w-5 h-5 text-[#0D9488]" />
                </div>
                <div>
                  <h4 className="text-[#0D9488] text-[10px] font-black uppercase tracking-widest">
                    Alamat Toko
                  </h4>
                  <p className="text-[#042F2E] text-sm mt-1 leading-relaxed font-semibold">
                    {siteConfig.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-[#99F6E4]/30 shadow-sm hover:border-[#0D9488]/40 transition-all duration-300">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#E6FFFA] rounded-xl flex items-center justify-center flex-shrink-0 border border-[#99F6E4]/40">
                  <FaWhatsapp className="w-5 h-5 text-[#25D366]" />
                </div>
                <div className="flex-1">
                  <h4 className="text-[#0D9488] text-[10px] font-black uppercase tracking-widest">
                    Hubungi Kami
                  </h4>
                  <p className="text-[#042F2E] text-sm mt-0.5 font-bold tracking-wide">
                    {siteConfig.whatsappNumber}
                  </p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2.5 bg-[#25D366] hover:bg-[#1DA851] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md hover:shadow-green-200/50"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Chat WhatsApp
                    <LuExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-[#99F6E4]/30 shadow-sm hover:border-[#0D9488]/40 transition-all duration-300">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#E6FFFA] rounded-xl flex items-center justify-center flex-shrink-0 border border-[#99F6E4]/40">
                  <LuClock className="w-5 h-5 text-[#0369A1]" />
                </div>
                <div>
                  <h4 className="text-[#0D9488] text-[10px] font-black uppercase tracking-widest">
                    Jam Operasional
                  </h4>
                  <p className="text-[#042F2E] text-sm mt-1 font-bold">
                    Senin - Sabtu: <span className="text-slate-700">08.00 - 20.00</span>
                  </p>
                  <p className="text-rose-600 font-semibold text-xs mt-0.5 flex items-center gap-1">
                    Minggu &amp; Hari Libur: Tutup
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
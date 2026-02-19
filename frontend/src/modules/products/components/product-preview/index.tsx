import { Text } from "@/components/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@/types/types-compat"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

// Extract brand from title
function extractBrand(title: string): string | null {
  const brands = ['Avanti', 'PNI', 'President', 'Midland', 'Albrecht', 'CRT', 'Sirio', 'Megawat', 'Storm', 'Lemm', 'Cobra', 'JOPIX', 'Tacho']
  for (const brand of brands) {
    if (title.toLowerCase().includes(brand.toLowerCase())) {
      return brand
    }
  }
  return null
}

// Brand colors
const brandColors: Record<string, string> = {
  'Avanti': 'bg-red-600',
  'PNI': 'bg-purple-600',
  'President': 'bg-blue-700',
  'Midland': 'bg-green-700',
  'Albrecht': 'bg-orange-600',
  'CRT': 'bg-lime-700',
  'Sirio': 'bg-cyan-700',
  'Megawat': 'bg-red-700',
  'Storm': 'bg-sky-700',
  'Lemm': 'bg-amber-700',
  'Cobra': 'bg-slate-700',
  'JOPIX': 'bg-indigo-600',
  'Tacho': 'bg-teal-700',
}

// Get stock label from metadata or variant
function getStockBadge(product: HttpTypes.StoreProduct): { label: string, color: string } | null {
  const metadata = product.metadata as Record<string, any> | null
  const metadataStock = metadata?.stock_total as number | undefined
  const variant = product.variants?.[0]

  // Priority: metadata stock > variant inventory
  const qty = metadataStock !== undefined ? metadataStock : (variant?.inventory_quantity || 0)

  if (qty === 0) return { label: 'Stoc Epuizat', color: 'bg-red-600' }
  if (qty <= 5) return { label: `Ultimele ${qty} buc`, color: 'bg-orange-500' }
  return { label: `${qty} buc`, color: 'bg-green-600' }
}

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  const brand = product.subtitle || extractBrand(product.title || '')
  const brandClass = brand ? brandColors[brand] || 'bg-dark-600' : 'bg-dark-600'
  const stockBadge = getStockBadge(product)

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group h-full">
      <div
        data-testid="product-wrapper"
        className="h-full flex flex-col bg-dark-900/80 backdrop-blur-xl border border-dark-700/50 rounded-2xl overflow-hidden hover:border-primary-500/40 hover:bg-dark-800/80 hover:shadow-[0_8px_40px_rgba(168,85,247,0.12)] transition-all duration-500 group hover:-translate-y-1"
      >
        {/* Image container */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="full"
            isFeatured={isFeatured}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-60"></div>

          {/* Brand badge */}
          {brand && (
            <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-dark-900/70 backdrop-blur-sm border border-dark-600/50 text-white/90 text-[10px] font-bold uppercase tracking-wider rounded-md">
              {brand}
            </span>
          )}
          {/* Stock badge */}
          {stockBadge && (
            <span className={`absolute top-3 right-3 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md ${
              stockBadge.color === 'bg-red-600' 
                ? 'bg-red-500/90 text-white' 
                : stockBadge.color === 'bg-orange-500'
                  ? 'bg-amber-500/90 text-dark-900'
                  : 'bg-emerald-500/90 text-dark-900'
            }`}>
              {stockBadge.label}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          {/* Title */}
          <h3
            className="text-sm font-semibold text-white/90 leading-snug line-clamp-2 group-hover:text-primary-400 transition-colors duration-300 min-h-[2.5rem]"
            data-testid="product-title"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Price section */}
          <div className="mt-auto pt-4 flex items-end justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] text-dark-500 uppercase tracking-wider font-semibold mb-0.5">Price</span>
              {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
            </div>
            {/* Quick view arrow */}
            <div className="w-9 h-9 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-dark-500 group-hover:text-primary-400 group-hover:bg-primary-500/10 group-hover:border-primary-500/30 transition-all duration-300 group-hover:translate-x-0.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}

import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import AdvancedFilters from "@modules/store/components/refinement-list/advanced-filters"
import SearchWithSuggestions from "@modules/store/components/refinement-list/search-with-suggestions"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import SortDropdown from "@modules/store/components/sort-dropdown"
import { listCategories } from "@lib/data/categories"
import { listBrandsOnly } from "@lib/data/products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = async ({
  sortBy,
  page,
  countryCode,
  searchQuery,
  brand,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  searchQuery?: string
  brand?: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  // Fetch categories and brands in parallel - both are cached
  const [categories, brands] = await Promise.all([
    listCategories(),
    listBrandsOnly({ countryCode })
  ])
  
  // Map categories for filter - include parent_category_id for hierarchy
  const mappedCategories = (categories || []).map(cat => ({
    id: cat.id,
    name: cat.name,
    handle: cat.handle,
    productCount: cat.products?.length || 0,
    parent_category_id: cat.parent_category_id || null,
    category_children: cat.category_children || []
  }))

  return (
    <div className="py-6 content-container" data-testid="category-container">
      {/* Top Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <form action={`/${countryCode}/store`} method="GET">
            <div className="relative">
              <input
                type="text"
                name="q"
                defaultValue={searchQuery}
                placeholder="Search products..."
                className="w-full px-6 py-4 pl-14 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
              />
              <svg 
                className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-500 dark:text-neutral-400"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-primary-500 text-white font-medium rounded-xl hover:bg-primary-600 transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="flex flex-col small:flex-row small:items-start gap-6 relative">
        {/* Filters Sidebar - With high z-index */}
        <div className="relative z-30">
          <AdvancedFilters 
            sortBy={sort} 
            searchQuery={searchQuery}
            categories={mappedCategories}
            brands={brands}
            products={[]}
          />
        </div>
        
        {/* Products Section */}
        <div className="flex-1 w-full relative z-10">
          {/* Title + Sort Dropdown */}
          <div className="flex flex-col small:flex-row small:items-center small:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-3" data-testid="store-page-title">
                <span className="w-1.5 h-7 bg-primary-500 rounded-full"></span>
                {brand ? `${brand} Products` : searchQuery ? `Results for "${searchQuery}"` : "All Products"}
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 mt-1 text-sm">
                {brand
                  ? `All products from the brand ${brand}`
                  : searchQuery 
                    ? "Products found in our store" 
                    : "Discover our complete range of radio and communications equipment"
                }
              </p>
            </div>
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-3">
              <span className="text-neutral-600 dark:text-neutral-400 text-sm hidden small:inline">Sort:</span>
              <SortDropdown sortBy={sort} />
            </div>
          </div>
          
          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
              searchQuery={searchQuery}
              brand={brand}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate

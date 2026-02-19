
export interface StoreCountry {
  iso_2?: string
  iso_3?: string
  name?: string
  display_name?: string
}

export interface StoreRegion {
  id: string
  name: string
  currency_code: string
  tax_rate: number
  countries?: StoreCountry[]
  metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
}

export interface StoreProductImage {
  id?: string
  url: string
  rank?: number
}

export interface StoreProductOptionValue {
  id: string
  value: string
  option_id?: string
  metadata?: Record<string, any>
}

export interface StoreProductOption {
  id: string
  title: string
  product_id?: string
  values?: StoreProductOptionValue[]
  metadata?: Record<string, any>
}

export interface StorePriceRule {
  id?: string
  attribute?: string
  value?: string
  operator?: string
  priority?: number
}

export interface StorePrice {
  id?: string
  amount?: number
  currency_code?: string
  min_quantity?: number
  max_quantity?: number
  price_rules?: StorePriceRule[]
  [key: string]: any
}

export interface StoreCalculatedPrice {
  calculated_amount: number
  original_amount: number
  calculated_price: StorePrice
  original_price: StorePrice
  currency_code: string
  is_calculated_price_price_list?: boolean
  is_calculated_price_tax_inclusive?: boolean
}

export interface StoreProductVariant {
  id: string
  title?: string
  sku?: string
  barcode?: string
  ean?: string
  upc?: string
  inventory_quantity?: number
  manage_inventory?: boolean
  allow_backorder?: boolean
  weight?: number
  length?: number
  height?: number
  width?: number
  product_id?: string
  product?: StoreProduct
  prices?: StorePrice[]
  calculated_price?: StoreCalculatedPrice
  options?: StoreProductOptionValue[]
  images?: StoreProductImage[]
  metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
}

export interface StoreProductCategory {
  id: string
  name: string
  handle: string
  description?: string
  is_active?: boolean
  is_internal?: boolean
  rank?: number
  parent_category_id?: string | null
  parent_category?: StoreProductCategory | null
  category_children?: StoreProductCategory[]
  products?: StoreProduct[]
  metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
}

export interface StoreProduct {
  id: string
  title: string
  handle?: string
  subtitle?: string
  description?: string
  status?: string
  thumbnail?: string
  weight?: number
  length?: number
  height?: number
  width?: number
  type?: { id: string; value: string }
  type_id?: string
  tags?: { id: string; value: string }[]
  collection_id?: string
  collection?: StoreCollection
  categories?: StoreProductCategory[]
  options?: StoreProductOption[]
  variants?: StoreProductVariant[]
  images?: StoreProductImage[]
  metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
  [key: string]: any
}

export interface StoreCollection {
  id: string
  title?: string
  handle?: string
  metadata?: Record<string, any>
  products?: StoreProduct[]
  created_at?: string
  updated_at?: string
}

// ────────────────────────────────  Cart  ────────────────────────────────────

export interface StoreCartAddress {
  first_name?: string
  last_name?: string
  company?: string
  address_1?: string
  address_2?: string
  city?: string
  province?: string
  postal_code?: string
  country_code?: string
  phone?: string
  metadata?: Record<string, any>
  [key: string]: any
}

export interface StoreCartLineItem {
  id: string
  title: string
  subtitle?: string
  thumbnail: string
  quantity: number
  variant_id?: string
  variant?: StoreProductVariant
  product?: StoreProduct
  product_id?: string
  unit_price?: number
  total?: number
  subtotal?: number
  tax_total?: number
  discount_total?: number
  original_total?: number
  metadata?: Record<string, any>
  [key: string]: any
}

export interface StoreCartShippingOption {
  id: string
  name: string
  price_type?: string
  amount: number
  is_tax_inclusive?: boolean
  data?: Record<string, any>
  metadata?: Record<string, any>
  [key: string]: any
}

export interface StorePaymentSession {
  id: string
  provider_id?: string
  status?: string
  amount?: number
  currency_code?: string
  data?: Record<string, any>
  [key: string]: any
}

export interface StorePaymentCollection {
  id: string
  status?: string
  amount?: number
  currency_code?: string
  payment_sessions?: StorePaymentSession[]
  [key: string]: any
}

export interface StorePromotion {
  code?: string
  [key: string]: any
}

export interface StoreCart {
  id: string
  email?: string
  region_id?: string
  region?: StoreRegion
  currency_code?: string
  customer_id?: string
  items?: StoreCartLineItem[]
  shipping_address?: StoreCartAddress | null
  billing_address?: StoreCartAddress | null
  shipping_methods?: { id: string; name?: string; amount?: number; option_id?: string; [key: string]: any }[]
  payment_collection?: StorePaymentCollection | null
  promotions?: StorePromotion[]
  subtotal?: number
  total?: number
  tax_total?: number
  shipping_total?: number
  discount_total?: number
  item_subtotal?: number
  item_total?: number
  item_tax_total?: number
  original_total?: number
  original_item_total?: number
  original_item_subtotal?: number
  original_item_tax_total?: number
  completed_at?: string | null
  metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
  [key: string]: any
}

// ────────────────────────────────  Customer / Address  ──────────────────────

export interface StoreCustomerAddress {
  id: string
  first_name?: string
  last_name?: string
  company?: string
  address_1?: string
  address_2?: string
  city?: string
  province?: string
  postal_code?: string
  country_code?: string
  phone?: string
  is_default_shipping?: boolean
  is_default_billing?: boolean
  metadata?: Record<string, any>
  [key: string]: any
}

export interface StoreCustomer {
  id: string
  email?: string
  first_name?: string
  last_name?: string
  phone?: string
  has_account?: boolean
  shipping_addresses?: StoreCustomerAddress[]
  orders?: StoreOrder[]
  metadata?: Record<string, any>
  created_at?: string
  updated_at?: string
  [key: string]: any
}

// ────────────────────────────────  Order  ───────────────────────────────────

export interface StoreOrderLineItem {
  id: string
  title: string
  subtitle?: string
  thumbnail: string
  quantity: number
  variant_id?: string
  variant?: StoreProductVariant
  product?: StoreProduct
  product_id?: string
  unit_price?: number
  total?: number
  subtotal?: number
  tax_total?: number
  discount_total?: number
  original_total?: number
  metadata?: Record<string, any>
  [key: string]: any
}

export interface StoreOrder {
  id: string
  display_id: number
  status: string
  email?: string
  customer_id?: string
  customer?: StoreCustomer
  region_id?: string
  region?: StoreRegion
  currency_code: string
  items?: StoreOrderLineItem[]
  shipping_address?: StoreCartAddress | null
  billing_address?: StoreCartAddress | null
  shipping_methods?: any[]
  payment_collections?: StorePaymentCollection[]
  payment_status?: string
  fulfillment_status?: string
  subtotal?: number
  total?: number
  tax_total?: number
  shipping_total?: number
  discount_total?: number
  item_subtotal?: number
  paid_total?: number
  refunded_total?: number
  metadata?: Record<string, any>
  created_at: string
  updated_at?: string
  [key: string]: any
}

// ────────────────────────────────  Params / DTO  ───────────────────────────

export interface FindParams {
  limit?: number
  offset?: number
  order?: string
  fields?: string
  expand?: string
}

export interface StoreProductListParams {
  limit?: number
  offset?: number
  order?: string
  id?: string | string[]
  q?: string
  handle?: string
  category_id?: string | string[]
  collection_id?: string | string[]
  region_id?: string
  tag_id?: string | string[]
  type_id?: string | string[]
  created_at?: Record<string, string>
  updated_at?: Record<string, string>
  [key: string]: any
}

export interface StoreUpdateCart {
  region_id?: string
  email?: string
  shipping_address?: StoreCartAddress
  billing_address?: StoreCartAddress
  metadata?: Record<string, any>
  promo_codes?: string[]
  [key: string]: any
}

export interface StoreUpdateCustomer {
  first_name?: string
  last_name?: string
  phone?: string
  metadata?: Record<string, any>
  [key: string]: any
}

export interface StoreUpdateCustomerAddress {
  first_name?: string
  last_name?: string
  company?: string
  address_1?: string
  address_2?: string
  city?: string
  province?: string
  postal_code?: string
  country_code?: string
  phone?: string
  is_default_shipping?: boolean
  is_default_billing?: boolean
  metadata?: Record<string, any>
  [key: string]: any
}

export type StoreProductParams = StoreProductListParams

export interface StoreInitializePaymentSession {
  provider_id: string
  data?: Record<string, any>
  context?: Record<string, any>
  [key: string]: any
}

export interface StorePaymentProvider {
  id: string
  is_enabled?: boolean
  [key: string]: any
}

// ────────────────────────────────  Response wrappers  ──────────────────────

export interface StoreCartResponse {
  cart: StoreCart
}

export interface StoreProductResponse {
  product: StoreProduct
}

export interface StoreCustomerResponse {
  customer: StoreCustomer
}

export interface StoreOrderResponse {
  order: StoreOrder
}

export interface StoreRegionResponse {
  region: StoreRegion
}

export interface StoreProductCategoryListResponse {
  product_categories: StoreProductCategory[]
  count?: number
  offset?: number
  limit?: number
}

export interface StoreCollectionListResponse {
  collections: StoreCollection[]
  count?: number
  offset?: number
  limit?: number
}

export interface StoreOrderListResponse {
  orders: StoreOrder[]
  count?: number
  offset?: number
  limit?: number
}

export interface StoreShippingOptionListResponse {
  shipping_options: StoreCartShippingOption[]
}

export interface StorePaymentProviderListResponse {
  payment_providers: StorePaymentProvider[]
}

// ────────────────────────────  HttpTypes namespace  ─────────────────────────
// Re-export everything under an HttpTypes namespace so existing code like
// `HttpTypes.StoreProduct` keeps working with no changes.

export namespace HttpTypes {
  export type StoreProduct = import("@/types/types-compat").StoreProduct
  export type StoreProductVariant = import("@/types/types-compat").StoreProductVariant
  export type StoreProductOption = import("@/types/types-compat").StoreProductOption
  export type StoreProductImage = import("@/types/types-compat").StoreProductImage
  export type StoreProductCategory = import("@/types/types-compat").StoreProductCategory
  export type StoreProductListParams = import("@/types/types-compat").StoreProductListParams
  export type StoreRegion = import("@/types/types-compat").StoreRegion
  export type StoreCollection = import("@/types/types-compat").StoreCollection
  export type StoreCart = import("@/types/types-compat").StoreCart
  export type StoreCartLineItem = import("@/types/types-compat").StoreCartLineItem
  export type StoreCartAddress = import("@/types/types-compat").StoreCartAddress
  export type StoreCartShippingOption = import("@/types/types-compat").StoreCartShippingOption
  export type StoreCartResponse = import("@/types/types-compat").StoreCartResponse
  export type StoreCustomer = import("@/types/types-compat").StoreCustomer
  export type StoreCustomerAddress = import("@/types/types-compat").StoreCustomerAddress
  export type StoreCustomerResponse = import("@/types/types-compat").StoreCustomerResponse
  export type StoreUpdateCustomer = import("@/types/types-compat").StoreUpdateCustomer
  export type StoreUpdateCart = import("@/types/types-compat").StoreUpdateCart
  export type StoreOrder = import("@/types/types-compat").StoreOrder
  export type StoreOrderLineItem = import("@/types/types-compat").StoreOrderLineItem
  export type StoreOrderResponse = import("@/types/types-compat").StoreOrderResponse
  export type StorePaymentSession = import("@/types/types-compat").StorePaymentSession
  export type StorePaymentCollection = import("@/types/types-compat").StorePaymentCollection
  export type StorePromotion = import("@/types/types-compat").StorePromotion
  export type StorePrice = import("@/types/types-compat").StorePrice
  export type StoreRegionResponse = import("@/types/types-compat").StoreRegionResponse
  export type StoreProductResponse = import("@/types/types-compat").StoreProductResponse
  export type StoreProductCategoryListResponse = import("@/types/types-compat").StoreProductCategoryListResponse
  export type StoreCollectionListResponse = import("@/types/types-compat").StoreCollectionListResponse
  export type StoreOrderListResponse = import("@/types/types-compat").StoreOrderListResponse
  export type StoreShippingOptionListResponse = import("@/types/types-compat").StoreShippingOptionListResponse
  export type StorePaymentProviderListResponse = import("@/types/types-compat").StorePaymentProviderListResponse
  export type StorePaymentProvider = import("@/types/types-compat").StorePaymentProvider
  export type StoreProductParams = import("@/types/types-compat").StoreProductParams
  export type StoreInitializePaymentSession = import("@/types/types-compat").StoreInitializePaymentSession
  export type StoreUpdateCustomerAddress = import("@/types/types-compat").StoreUpdateCustomerAddress
  export type FindParams = import("@/types/types-compat").FindParams
}

export interface AnalyticsEvent {
  event: string;
  ecommerce?: {
    currency?: string;
    value?: number;
    items?: AnalyticsItem[];
  };
}

export interface AnalyticsItem {
  item_id: string;
  item_name: string;
  item_brand?: string;
  item_category?: string;
  item_variant?: string;
  price?: number;
  quantity?: number;
}

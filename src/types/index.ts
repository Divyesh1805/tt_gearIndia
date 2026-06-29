export interface IProduct {
  _id: string;
  slug: string;
  name: string;
  category: 'blade' | 'rubber';
  brand: string;
  imageUrl: string;
  aliases: string[];
  specs: {
    speed?: number;
    spin?: number;
    control?: number;
    hardness?: string;
    type?: string;
  };
  description?: string;
  isBestseller?: boolean;
}

export interface IPriceEntry {
  _id: string;
  productId: string;
  store: 'topspin' | 'tt-empire' | 'tt-lover' | 'wott';
  storeName: string;
  storeUrl: string;
  price: number;
  currency: 'INR';
  inStock: boolean;
  buyUrl: string;
  scrapedAt: string;
}

export interface IProPlayer {
  _id: string;
  name: string;
  country: string;
  imageUrl: string;
  ranking: number;
  setup: {
    blade: IProduct;
    forehändRubber: IProduct;
    backhandRubber: IProduct;
  };
  bio: string;
  playStyle: string;
  achievements: string[];
}

export interface IProductWithPrices extends IProduct {
  prices: IPriceEntry[];
  lowestPrice: number;
  lowestPriceStore: string;
}

export interface IScrapeResult {
  added: number;
  updated: number;
  unchanged: number;
  errors: string[];
}

export interface IAdvisorContext {
  budget?: number;
  playStyle?: string;
  level?: string;
  tablePosition?: string;
}

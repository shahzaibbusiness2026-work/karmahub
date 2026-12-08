export interface TrajectoryPoint {
  year: string;
  height: string;
  val: string;
}

export interface CommunityItem {
  name: string;
  karma: number;
  percent: string;
  color?: string;
}

export interface BadgeItem {
  title: string;
  date: string;
  icon: string;
  color: string;
}

export type PlatformId =
  | "reddit"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "youtube"
  | "discord"
  | "gamepass"
  | "playstation"
  | "steam"
  | "other";

export interface Account {
  id: string;
  platform?: PlatformId;
  title: string;
  subtitle: string;
  registrationDate: string;
  sku: string;
  ageYears: number;
  ageDisplay: string;
  price: number;
  stock: number;
  tier: string;
  types: string[];
  postKarma: number;
  commentKarma: number;
  totalKarma: number;
  totalKarmaDisplay: string;
  postsCount: number;
  commentsCount: number;
  badge: string;
  badgeType: "verified" | "best-value" | "premium";
  emailStatus: string;
  shadowbanAudit: string;
  tags: string[];
  subreddit?: string;
  bannerTheme?: "volcano" | "cosmic" | "bull_growth" | "mountains" | "synthwave" | "candlestick" | "reddit" | "instagram" | "facebook" | "tiktok" | "x" | "youtube" | "discord" | "gamepass" | "playstation";
  description?: string;
  activityStatus?: string;
  // Platform + marketplace fields (G2G / Z2U style listing spec)
  followers?: number;
  followersDisplay?: string;
  country?: string;
  fullAccess?: boolean;
  twoFA?: boolean;
  deliveryTime?: string;
  soldCount?: number;
  sellerName?: string;
  sellerRating?: number;
  communities: CommunityItem[];
  badges: BadgeItem[];
  trajectory: TrajectoryPoint[];
  hash: string;
  vaultPasskey: string;
  vaultUsername: string;
  vaultEmail: string;
  vaultToken: string;
}

export interface PlatformCategory {
  id: string;
  name: string;
  count: string;
  icon: string;
  active?: boolean;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

export interface OrderData {
  orderId: string;
  timestamp: string;
  account: Account;
  quantity: number;
  subtotal: number;
  email: string;
  status?: "locked" | "released" | "disputed";
  paymentMethod?: string;
}

export interface AdminActivityLog {
  id: string;
  timestamp: string;
  type: "order" | "listing" | "escrow" | "security";
  message: string;
  badge: string;
}

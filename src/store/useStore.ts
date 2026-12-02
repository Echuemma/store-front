import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";

// ════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "hair" | "nails" | "accessories";
  image: string;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
  isSale?: boolean;
  tags: string[];
  variant?: string;
}

export interface ProductOptions {
  size?: string;
  colour?: string;
  length?: string;
  [key: string]: string | undefined;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedOptions?: ProductOptions;
}

export interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
  category: string;
  description?: string;
  image?: string;
}

export interface Appointment {
  id: string;
  service: Service;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled";
  createdAt: string;
}

export type LoyaltyTier = "Petal" | "Blossom" | "Rose" | "Garden";

export interface PointTransaction {
  id: string;
  amount: number;
  reason: string;
  date: string;
}

function getTier(points: number): LoyaltyTier {
  if (points >= 5000) return "Garden";
  if (points >= 1500) return "Rose";
  if (points >= 500)  return "Blossom";
  return "Petal";
}

function makeItemId(productId: string, options?: ProductOptions): string {
  if (!options || Object.keys(options).length === 0) return productId;
  return productId + "__" + Object.entries(options).sort().map(([k,v]) => k+":"+v).join("_");
}

function computeCart(items: CartItem[]) {
  return {
    cartTotal: items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    cartCount: items.reduce((sum, i) => sum + i.quantity, 0),
  };
}

// ════════════════════════════════════════════════════════════
// INTERFACE
// ════════════════════════════════════════════════════════════

interface StoreState {
  // Cart
  cartItems: CartItem[];
  cartTotal: number;
  cartCount: number;
  addToCart: (product: Product, options?: ProductOptions, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlistItems: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (id: string) => boolean;

  // Loyalty
  points: number;
  tier: LoyaltyTier;
  pointsHistory: PointTransaction[];
  addPoints: (amount: number, reason: string) => void;
  redeemPoints: (amount: number) => void;

  // Booking
  selectedService: Service | null;
  selectedDate: string | null;
  selectedTime: string | null;
  bookingStep: 1 | 2 | 3;
  bookingHistory: Appointment[];
  setService: (s: Service) => void;
  setDate: (d: string) => void;
  setTime: (t: string) => void;
  setStep: (n: 1 | 2 | 3) => void;
  clearBooking: () => void;
  addBooking: (appt: Appointment) => void;

  // UI (not persisted)
  cartOpen: boolean;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  quickViewProduct: Product | null;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setMobileMenuOpen: (v: boolean) => void;
  setQuickViewProduct: (p: Product | null) => void;

  // User
  displayName: string;
  email: string;
  phone: string;
  avatar: string;
  isLoggedIn: boolean;
  recentlyViewed: Product[];
  addToRecentlyViewed: (p: Product) => void;
}

// ════════════════════════════════════════════════════════════
// STORE
// ════════════════════════════════════════════════════════════

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (set, get) => ({

        // Cart
        cartItems: [],
        cartTotal: 0,
        cartCount: 0,

        addToCart: (product, options, qty = 1) => {
          const id = makeItemId(product.id, options);
          set((state) => {
            const existing = state.cartItems.find((i) => i.id === id);
            const cartItems = existing
              ? state.cartItems.map((i) => i.id === id ? { ...i, quantity: i.quantity + qty } : i)
              : [...state.cartItems, { id, product, quantity: qty, selectedOptions: options }];
            return { cartItems, ...computeCart(cartItems) };
          });
        },

        removeFromCart: (id) => {
          set((state) => {
            const cartItems = state.cartItems.filter((i) => i.id !== id);
            return { cartItems, ...computeCart(cartItems) };
          });
        },

        updateQuantity: (id, qty) => {
          set((state) => {
            const cartItems = qty <= 0
              ? state.cartItems.filter((i) => i.id !== id)
              : state.cartItems.map((i) => i.id === id ? { ...i, quantity: qty } : i);
            return { cartItems, ...computeCart(cartItems) };
          });
        },

        clearCart: () => set({ cartItems: [], cartTotal: 0, cartCount: 0 }),

        // Wishlist
        wishlistItems: [],

        addToWishlist: (product) => {
          set((state) => {
            if (state.wishlistItems.find((p) => p.id === product.id)) return state;
            return { wishlistItems: [...state.wishlistItems, product] };
          });
        },

        removeFromWishlist: (id) => {
          set((state) => ({ wishlistItems: state.wishlistItems.filter((p) => p.id !== id) }));
        },

        toggleWishlist: (product) => {
          get().wishlistItems.find((p) => p.id === product.id)
            ? get().removeFromWishlist(product.id)
            : get().addToWishlist(product);
        },

        isWishlisted: (id) => get().wishlistItems.some((p) => p.id === id),

        // Loyalty
        points: 350,
        tier: "Petal",
        pointsHistory: [{
          id: "welcome",
          amount: 350,
          reason: "Welcome bonus 🌸",
          date: new Date().toISOString(),
        }],

        addPoints: (amount, reason) => {
          set((state) => {
            const points = state.points + amount;
            return {
              points,
              tier: getTier(points),
              pointsHistory: [{ id: "pt_" + Date.now(), amount, reason, date: new Date().toISOString() }, ...state.pointsHistory],
            };
          });
        },

        redeemPoints: (amount) => {
          set((state) => {
            if (state.points < amount) return state;
            const points = state.points - amount;
            return {
              points,
              tier: getTier(points),
              pointsHistory: [{ id: "pt_" + Date.now(), amount: -amount, reason: "Points redeemed", date: new Date().toISOString() }, ...state.pointsHistory],
            };
          });
        },

        // Booking
        selectedService: null,
        selectedDate: null,
        selectedTime: null,
        bookingStep: 1,
        bookingHistory: [],
        setService: (s) => set({ selectedService: s }),
        setDate: (d) => set({ selectedDate: d }),
        setTime: (t) => set({ selectedTime: t }),
        setStep: (n) => set({ bookingStep: n }),
        clearBooking: () => set({ selectedService: null, selectedDate: null, selectedTime: null, bookingStep: 1 }),
        addBooking: (appt) => set((state) => ({ bookingHistory: [appt, ...state.bookingHistory] })),

        // UI
        cartOpen: false,
        searchOpen: false,
        mobileMenuOpen: false,
        quickViewProduct: null,
        setCartOpen: (v) => set({ cartOpen: v }),
        setSearchOpen: (v) => set({ searchOpen: v }),
        setMobileMenuOpen: (v) => set({ mobileMenuOpen: v }),
        setQuickViewProduct: (p) => set({ quickViewProduct: p }),

        // User
        displayName: "Beauty Babe",
        email: "",
        phone: "",
        avatar: "🌸",
        isLoggedIn: true,
        recentlyViewed: [],
        addToRecentlyViewed: (p) => {
          set((state) => {
            const filtered = state.recentlyViewed.filter((r) => r.id !== p.id);
            return { recentlyViewed: [p, ...filtered].slice(0, 10) };
          });
        },
      }),

      {
        name: "horizon-store",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          cartItems:      state.cartItems,
          cartTotal:      state.cartTotal,
          cartCount:      state.cartCount,
          wishlistItems:  state.wishlistItems,
          points:         state.points,
          tier:           state.tier,
          pointsHistory:  state.pointsHistory,
          bookingHistory: state.bookingHistory,
          displayName:    state.displayName,
          email:          state.email,
          phone:          state.phone,
          avatar:         state.avatar,
          isLoggedIn:     state.isLoggedIn,
          recentlyViewed: state.recentlyViewed,
          // UI excluded — cartOpen, searchOpen, mobileMenuOpen, quickViewProduct
        }),
      }
    ),
    { name: "HorizonStore", enabled: process.env.NODE_ENV === "development" }
  )
);

// Selectors
export const selectCartItems  = (s: StoreState) => s.cartItems;
export const selectCartTotal  = (s: StoreState) => s.cartTotal;
export const selectCartCount  = (s: StoreState) => s.cartCount;
export const selectWishlist   = (s: StoreState) => s.wishlistItems;
export const selectPoints     = (s: StoreState) => s.points;
export const selectTier       = (s: StoreState) => s.tier;
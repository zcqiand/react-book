interface MegaStore {
  // 认证域
  user: UserProfile | null;
  token: string | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  // 主题域
  theme: "light" | "dark";
  primaryColor: string;
  toggleMode: () => void;
  setPrimaryColor: (color: string) => void;
  // 购物车域
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}
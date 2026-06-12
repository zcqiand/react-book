import * as React from "react";
import { create } from "zustand";

/* ===================================================
   Slice 1: useAuthStore —— 用户认证状态
   =================================================== */

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  login: (email: string, password: string) => void;
  logout: () => void;
}

type AuthStore = AuthState & AuthActions;

const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (email: string, _password: string) =>
    set({
      user: {
        id: "u-001",
        name: email.split("@")[0],
        email,
        role: "admin",
      },
      token: "mock-jwt-token-xyz",
      isAuthenticated: true,
    }),

  logout: () =>
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    }),
}));

/* ===================================================
   Slice 2: useThemeStore —— 主题偏好
   =================================================== */

interface ThemeState {
  mode: "light" | "dark";
  primaryColor: string;
}

interface ThemeActions {
  toggleMode: () => void;
  setPrimaryColor: (color: string) => void;
}

type ThemeStore = ThemeState & ThemeActions;

const useThemeStore = create<ThemeStore>((set) => ({
  mode: "light",
  primaryColor: "#3b82f6",

  toggleMode: () =>
    set((state) => ({
      mode: state.mode === "light" ? "dark" : "light",
    })),

  setPrimaryColor: (color: string) => set({ primaryColor: color }),
}));

/* ===================================================
   Slice 3: useCartStore —— 购物车状态
   =================================================== */

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

interface CartActions {
  addItem: (product: Omit<CartItem, "quantity">) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalCount: () => number;
}

type CartStore = CartState & CartActions;

const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (product) =>
    set((state) => {
      const existing = state.items.find(
        (item) => item.productId === product.productId
      );
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === product.productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { ...product, quantity: 1 }],
      };
    }),

  removeItem: (productId: string) =>
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    })),

  updateQuantity: (productId: string, quantity: number) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((item) => item.productId !== productId)
          : state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            ),
    })),

  clearCart: () => set({ items: [] }),

  getTotalPrice: () =>
    get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

  getTotalCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),
}));

/* ===================================================
   UI 组件：各 slice 独立消费，互不干扰
   =================================================== */

const SAMPLE_PRODUCTS: Array<Omit<CartItem, "quantity">> = [
  { productId: "p-001", name: "React 实战指南", price: 79 },
  { productId: "p-002", name: "TypeScript 进阶", price: 69 },
  { productId: "p-003", name: "Tailwind CSS 秘籍", price: 49 },
];

function AuthPanel(): React.ReactElement {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  if (isAuthenticated && user) {
    return (
      <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
          认证状态
        </h3>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {user.name}（{user.role}） - {user.email}
        </p>
        <button
          onClick={logout}
          className="mt-2 px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
        >
          退出登录
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
      <h3 className="font-bold text-gray-900 dark:text-white mb-2">
        认证状态
      </h3>
      <p className="text-sm text-gray-500 mb-2">未登录</p>
      <button
        onClick={() => login("demo@example.com", "password")}
        className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
      >
        模拟登录
      </button>
    </div>
  );
}

function ThemePanel(): React.ReactElement {
  const mode = useThemeStore((state) => state.mode);
  const primaryColor = useThemeStore((state) => state.primaryColor);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const setPrimaryColor = useThemeStore((state) => state.setPrimaryColor);

  const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
      <h3 className="font-bold text-gray-900 dark:text-white mb-2">
        主题偏好
      </h3>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          模式：{mode === "light" ? "亮色" : "暗色"}
        </span>
        <button
          onClick={toggleMode}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-600 rounded text-sm dark:text-white"
        >
          切换
        </button>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600 dark:text-gray-400">主色：</span>
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setPrimaryColor(c)}
            className="w-6 h-6 rounded-full border-2"
            style={{
              backgroundColor: c,
              borderColor: primaryColor === c ? "#000" : "transparent",
            }}
            aria-label={`选择颜色 ${c}`}
          />
        ))}
      </div>
    </div>
  );
}

function CartPanel(): React.ReactElement {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const totalCount = useCartStore((state) => state.getTotalCount());

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900 dark:text-white">
          购物车（{totalCount} 件）
        </h3>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-red-500 text-sm hover:text-red-700"
          >
            清空
          </button>
        )}
      </div>

      <div className="mb-3 flex gap-2 flex-wrap">
        {SAMPLE_PRODUCTS.map((product) => (
          <button
            key={product.productId}
            onClick={() => addItem(product)}
            className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600"
          >
            + {product.name}（¥{product.price}）
          </button>
        ))}
      </div>

      {items.length === 0 && (
        <p className="text-sm text-gray-400">购物车为空，点击上方按钮添加商品</p>
      )}

      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.productId}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  updateQuantity(item.productId, item.quantity - 1)
                }
                className="w-6 h-6 bg-gray-200 dark:bg-gray-600 rounded text-gray-700 dark:text-white"
              >
                -
              </button>
              <span className="text-gray-900 dark:text-white w-4 text-center">
                {item.quantity}
              </span>
              <button
                onClick={() =>
                  updateQuantity(item.productId, item.quantity + 1)
                }
                className="w-6 h-6 bg-gray-200 dark:bg-gray-600 rounded text-gray-700 dark:text-white"
              >
                +
              </button>
              <span className="text-gray-600 dark:text-gray-400 w-16 text-right">
                ¥{item.price * item.quantity}
              </span>
              <button
                onClick={() => removeItem(item.productId)}
                className="text-red-500 text-xs"
              >
                移除
              </button>
            </div>
          </li>
        ))}
      </ul>

      {items.length > 0 && (
        <div className="mt-3 pt-3 border-t dark:border-gray-600 text-right font-bold text-gray-900 dark:text-white">
          合计：¥{totalPrice}
        </div>
      )}
    </div>
  );
}

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-lg mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        切片模式：三个独立 Store
      </h1>
      <AuthPanel />
      <ThemePanel />
      <CartPanel />
    </div>
  );
}

export default App;
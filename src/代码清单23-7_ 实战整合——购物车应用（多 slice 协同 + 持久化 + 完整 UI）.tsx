import * as React from "react";
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

/* ===================================================
   Product 数据类型
   =================================================== */

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageEmoji: string;
}

const PRODUCTS: Product[] = [
  { id: "b-001", name: "React 设计模式", price: 89, category: "前端", imageEmoji: "" },
  { id: "b-002", name: "TypeScript 实战", price: 79, category: "前端", imageEmoji: "" },
  { id: "b-003", name: "Node.js 后端开发", price: 69, category: "后端", imageEmoji: "" },
  { id: "b-004", name: "SQL 必知必会", price: 59, category: "数据库", imageEmoji: "" },
  { id: "b-005", name: "Docker 入门", price: 49, category: "运维", imageEmoji: "" },
  { id: "b-006", name: "算法图解", price: 55, category: "基础", imageEmoji: "" },
];

/* ===================================================
   Slice 1: useCartStore（购物车，带 persist + devtools）
   =================================================== */

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

interface CartActions {
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  isInCart: (productId: string) => boolean;
}

type CartStore = CartState & CartActions;

const useCartStore = create<CartStore>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        addToCart: (product: Product) =>
          set((state) => {
            const existing = state.items.find(
              (item) => item.product.id === product.id
            );
            if (existing) {
              return {
                items: state.items.map((item) =>
                  item.product.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                ),
              };
            }
            return { items: [...state.items, { product, quantity: 1 }] };
          }, undefined, "cart/addToCart"),

        removeFromCart: (productId: string) =>
          set(
            (state) => ({
              items: state.items.filter(
                (item) => item.product.id !== productId
              ),
            }),
            false,
            { type: "cart/removeFromCart", productId }
          ),

        updateQuantity: (productId: string, quantity: number) =>
          set(
            (state) => ({
              items:
                quantity <= 0
                  ? state.items.filter(
                      (item) => item.product.id !== productId
                    )
                  : state.items.map((item) =>
                      item.product.id === productId
                        ? { ...item, quantity }
                        : item
                    ),
            }),
            false,
            { type: "cart/updateQuantity", productId, quantity }
          ),

        clearCart: () =>
          set({ items: [] }, undefined, "cart/clearCart"),

        getCartTotal: () =>
          get().items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          ),

        getCartCount: () =>
          get().items.reduce((sum, item) => sum + item.quantity, 0),

        isInCart: (productId: string) =>
          get().items.some((item) => item.product.id === productId),
      }),
      { name: "shopping-cart" }
    ),
    { name: "CartStore" }
  )
);

/* ===================================================
   Slice 2: useAuthStore（认证，带 persist）
   =================================================== */

interface UserInfo {
  id: string;
  name: string;
}

interface AuthState {
  user: UserInfo | null;
}

interface AuthActions {
  login: (name: string) => void;
  logout: () => void;
}

type AuthStore = AuthState & AuthActions;

const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set) => ({
        user: null,

        login: (name: string) =>
          set(
            { user: { id: "u-001", name } },
            false,
            { type: "auth/login", name }
          ),

        logout: () =>
          set({ user: null }, undefined, "auth/logout"),
      }),
      { name: "auth-data" }
    ),
    { name: "AuthStore" }
  )
);

/* ===================================================
   Slice 3: useUIStore（UI 状态，不持久化）
   =================================================== */

interface UIState {
  selectedCategory: string;
  showCart: boolean;
}

interface UIActions {
  setSelectedCategory: (category: string) => void;
  toggleCart: () => void;
}

type UIStore = UIState & UIActions;

const useUIStore = create<UIStore>()(
  devtools(
    (set) => ({
      selectedCategory: "全部",
      showCart: false,

      setSelectedCategory: (category: string) =>
        set({ selectedCategory: category }, false, {
          type: "ui/setSelectedCategory",
          category,
        }),

      toggleCart: () =>
        set(
          (state) => ({ showCart: !state.showCart }),
          false,
          { type: "ui/toggleCart" }
        ),
    }),
    { name: "UIStore" }
  )
);

/* ===================================================
   组件：头部导航
   =================================================== */

function Header(): React.ReactElement {
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const cartCount = useCartStore((state) => state.getCartCount());
  const toggleCart = useUIStore((state) => state.toggleCart);

  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 shadow">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white">
        技术书店
      </h1>
      <div className="flex items-center gap-4">
        <button
          onClick={toggleCart}
          className="relative px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          购物车
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        {user ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {user.name}
            </span>
            <button
              onClick={logout}
              className="text-sm text-red-500 hover:text-red-700"
            >
              退出
            </button>
          </div>
        ) : (
          <button
            onClick={() => login("技术爱好者")}
            className="text-sm text-blue-500 hover:text-blue-700"
          >
            登录
          </button>
        )}
      </div>
    </header>
  );
}

/* ===================================================
   组件：分类筛选栏
   =================================================== */

function CategoryFilter(): React.ReactElement {
  const selectedCategory = useUIStore((state) => state.selectedCategory);
  const setSelectedCategory = useUIStore((state) => state.setSelectedCategory);

  const categories: string[] = [
    "全部",
    ...Array.from(new Set(PRODUCTS.map((p) => p.category))),
  ];

  return (
    <div className="flex gap-2 py-3 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`px-3 py-1 rounded-full text-sm ${
            selectedCategory === cat
              ? "bg-blue-500 text-white"
              : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

/* ===================================================
   组件：商品卡片
   =================================================== */

function ProductCard({ product }: { product: Product }): React.ReactElement {
  const addToCart = useCartStore((state) => state.addToCart);
  const isInCart = useCartStore((state) => state.isInCart(product.id));

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow hover:shadow-md transition-shadow">
      <div className="text-4xl text-center mb-2">{product.imageEmoji}</div>
      <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
        {product.name}
      </h3>
      <p className="text-xs text-gray-500 mb-2">{product.category}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-red-500">
          ¥{product.price}
        </span>
        <button
          onClick={() => addToCart(product)}
          className={`px-3 py-1 rounded text-sm ${
            isInCart
              ? "bg-green-500 text-white"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          {isInCart ? "已在购物车" : "加入购物车"}
        </button>
      </div>
    </div>
  );
}

/* ===================================================
   组件：商品列表
   =================================================== */

function ProductList(): React.ReactElement {
  const selectedCategory = useUIStore((state) => state.selectedCategory);

  const filtered =
    selectedCategory === "全部"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {filtered.map((product) => (
        <ProductCard key={product.id} product={product}      ))}
    </div>
  );
}

/* ===================================================
   组件：购物车侧边栏
   =================================================== */

function CartSidebar(): React.ReactElement | null {
  const showCart = useUIStore((state) => state.showCart);
  const toggleCart = useUIStore((state) => state.toggleCart);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const total = useCartStore((state) => state.getCartTotal());
  const user = useAuthStore((state) => state.user);

  if (!showCart) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={toggleCart}
      />
      <div className="relative w-80 bg-white dark:bg-gray-800 shadow-lg flex flex-col">
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="font-bold text-gray-900 dark:text-white">
            购物车（{items.length} 件商品）
          </h2>
          <button
            onClick={toggleCart}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            关闭
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 && (
            <p className="text-gray-400 text-center py-8">
              购物车是空的
            </p>
          )}
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded"
            >
              <span className="text-2xl">{item.product.imageEmoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {item.product.name}
                </p>
                <p className="text-xs text-gray-500">
                  ¥{item.product.price} x {item.quantity} = ¥
                  {item.product.price * item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    updateQuantity(item.product.id, item.quantity - 1)
                  }
                  className="w-6 h-6 bg-gray-200 dark:bg-gray-600 rounded text-sm dark:text-white"
                >
                  -
                </button>
                <span className="text-sm w-4 text-center text-gray-900 dark:text-white">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateQuantity(item.product.id, item.quantity + 1)
                  }
                  className="w-6 h-6 bg-gray-200 dark:bg-gray-600 rounded text-sm dark:text-white"
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-red-500 text-xs ml-1"
                >
                  删
                </button>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t dark:border-gray-700 space-y-3">
            <div className="flex items-center justify-between font-bold text-gray-900 dark:text-white">
              <span>合计</span>
              <span>¥{total}</span>
            </div>
            <button
              onClick={() => {
                if (user) {
                  alert(`下单成功！共 ${items.length} 件商品，合计 ¥${total}`);
                  clearCart();
                  toggleCart();
                } else {
                  alert("请先登录后再结算");
                }
              }}
              className="w-full py-2 bg-green-500 text-white rounded hover:bg-green-600 font-medium"
            >
              {user ? "结算" : "登录后结算"}
            </button>
            <button
              onClick={clearCart}
              className="w-full py-2 text-red-500 text-sm hover:text-red-700"
            >
              清空购物车
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===================================================
   主应用
   =================================================== */

function App(): React.ReactElement {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="max-w-3xl mx-auto p-4">
        <CategoryFilter />
        <ProductList />
      </main>
      <CartSidebar />
    </div>
  );
}

export default App;
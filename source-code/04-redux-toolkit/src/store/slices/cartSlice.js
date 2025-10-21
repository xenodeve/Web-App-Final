import { createSlice, nanoid } from '@reduxjs/toolkit';

// Sample products data
const sampleProducts = [
  {
    id: 'prod-1',
    name: 'iPhone 15 Pro',
    price: 39900,
    image: '📱',
    category: 'สมาร์ทโฟน',
    description: 'iPhone รุ่นล่าสุดด้วยชิป A17 Pro',
    stock: 50,
    rating: 4.8,
    brand: 'Apple'
  },
  {
    id: 'prod-2',
    name: 'MacBook Air M3',
    price: 44900,
    image: '💻',
    category: 'คอมพิวเตอร์',
    description: 'MacBook Air ชิป M3 ประสิทธิภาพสูง',
    stock: 25,
    rating: 4.9,
    brand: 'Apple'
  },
  {
    id: 'prod-3',
    name: 'AirPods Pro 2',
    price: 8900,
    image: '🎧',
    category: 'หูฟัง',
    description: 'หูฟังไร้สาย Active Noise Cancellation',
    stock: 100,
    rating: 4.7,
    brand: 'Apple'
  },
  {
    id: 'prod-4',
    name: 'Samsung Galaxy S24',
    price: 32900,
    image: '📱',
    category: 'สมาร์ทโฟน',
    description: 'Android flagship ล่าสุดจาก Samsung',
    stock: 30,
    rating: 4.6,
    brand: 'Samsung'
  },
  {
    id: 'prod-5',
    name: 'iPad Pro 12.9"',
    price: 41900,
    image: '📟',
    category: 'แท็บเล็ต',
    description: 'iPad Pro หน้าจอ 12.9 นิ้ว ชิป M2',
    stock: 15,
    rating: 4.8,
    brand: 'Apple'
  }
];

// Initial state
const initialState = {
  items: [], // Cart items
  products: sampleProducts, // Available products
  totalItems: 0,
  totalAmount: 0,
  discountAmount: 0,
  taxAmount: 0,
  shippingCost: 0,
  finalAmount: 0,
  appliedCoupons: [],
  shippingAddress: null,
  paymentMethod: null,
  orderHistory: [],
  wishlist: [],
  recentlyViewed: [],
  isLoading: false,
  error: null,
  cartSettings: {
    taxRate: 0.07, // 7% VAT
    freeShippingThreshold: 1000,
    standardShippingCost: 50,
    expressShippingCost: 150,
    maxQuantityPerItem: 10
  },
  availableCoupons: [
    {
      code: 'SAVE10',
      type: 'percentage',
      value: 10,
      minAmount: 500,
      description: 'ลด 10% เมื่อซื้อครบ 500 บาท',
      expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 days
    },
    {
      code: 'SAVE100',
      type: 'fixed',
      value: 100,
      minAmount: 1000,
      description: 'ลด 100 บาท เมื่อซื้อครบ 1000 บาท',
      expiresAt: Date.now() + (15 * 24 * 60 * 60 * 1000) // 15 days
    },
    {
      code: 'FREESHIP',
      type: 'shipping',
      value: 0,
      minAmount: 300,
      description: 'ฟรีค่าจัดส่ง เมื่อซื้อครบ 300 บาท',
      expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
    }
  ]
};

// Helper function to calculate totals
const calculateTotals = (state) => {
  // Calculate subtotal
  const subtotal = state.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  // Calculate discount
  let discount = 0;
  state.appliedCoupons.forEach(coupon => {
    if (coupon.type === 'percentage') {
      discount += subtotal * (coupon.value / 100);
    } else if (coupon.type === 'fixed') {
      discount += coupon.value;
    }
  });

  // Calculate tax (after discount)
  const taxableAmount = subtotal - discount;
  const tax = taxableAmount * state.cartSettings.taxRate;

  // Calculate shipping
  let shipping = 0;
  const hasShippingCoupon = state.appliedCoupons.some(coupon => coupon.type === 'shipping');
  
  if (!hasShippingCoupon) {
    if (subtotal >= state.cartSettings.freeShippingThreshold) {
      shipping = 0;
    } else {
      shipping = state.cartSettings.standardShippingCost;
    }
  }

  // Update state
  state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0);
  state.totalAmount = subtotal;
  state.discountAmount = discount;
  state.taxAmount = tax;
  state.shippingCost = shipping;
  state.finalAmount = subtotal - discount + tax + shipping;
};

// Cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart
    addToCart: (state, action) => {
      const { productId, quantity = 1, customization = {} } = action.payload;
      const product = state.products.find(p => p.id === productId);
      
      if (product && product.stock > 0) {
        const existingItem = state.items.find(item => 
          item.productId === productId && 
          JSON.stringify(item.customization) === JSON.stringify(customization)
        );

        if (existingItem) {
          // Increase quantity if item exists
          const newQuantity = Math.min(
            existingItem.quantity + quantity,
            state.cartSettings.maxQuantityPerItem,
            product.stock
          );
          existingItem.quantity = newQuantity;
          existingItem.updatedAt = Date.now();
        } else {
          // Add new item
          const cartItem = {
            id: nanoid(),
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            brand: product.brand,
            quantity: Math.min(quantity, state.cartSettings.maxQuantityPerItem, product.stock),
            customization,
            addedAt: Date.now(),
            updatedAt: Date.now()
          };
          state.items.push(cartItem);
        }

        // Update product stock
        product.stock -= quantity;

        // Add to recently viewed if not already there
        const recentIndex = state.recentlyViewed.findIndex(id => id === productId);
        if (recentIndex !== -1) {
          state.recentlyViewed.splice(recentIndex, 1);
        }
        state.recentlyViewed.unshift(productId);
        state.recentlyViewed = state.recentlyViewed.slice(0, 10); // Keep only last 10

        calculateTotals(state);
      }
    },

    // Remove item from cart
    removeFromCart: (state, action) => {
      const itemId = action.payload;
      const itemIndex = state.items.findIndex(item => item.id === itemId);
      
      if (itemIndex !== -1) {
        const item = state.items[itemIndex];
        
        // Restore product stock
        const product = state.products.find(p => p.id === item.productId);
        if (product) {
          product.stock += item.quantity;
        }

        // Remove item
        state.items.splice(itemIndex, 1);
        calculateTotals(state);
      }
    },

    // Update item quantity
    updateQuantity: (state, action) => {
      const { itemId, quantity } = action.payload;
      const item = state.items.find(item => item.id === itemId);
      const product = state.products.find(p => p.id === item?.productId);

      if (item && product && quantity > 0) {
        const quantityDiff = quantity - item.quantity;
        
        // Check if we have enough stock
        if (quantityDiff > 0 && product.stock < quantityDiff) {
          return; // Not enough stock
        }

        // Check max quantity per item
        if (quantity > state.cartSettings.maxQuantityPerItem) {
          return;
        }

        // Update quantities
        item.quantity = quantity;
        item.updatedAt = Date.now();
        product.stock -= quantityDiff;

        calculateTotals(state);
      }
    },

    // Clear entire cart
    clearCart: (state) => {
      // Restore stock for all items
      state.items.forEach(item => {
        const product = state.products.find(p => p.id === item.productId);
        if (product) {
          product.stock += item.quantity;
        }
      });

      state.items = [];
      state.appliedCoupons = [];
      calculateTotals(state);
    },

    // Apply coupon
    applyCoupon: (state, action) => {
      const couponCode = action.payload.toUpperCase();
      const coupon = state.availableCoupons.find(c => c.code === couponCode);
      const isAlreadyApplied = state.appliedCoupons.some(c => c.code === couponCode);

      if (coupon && !isAlreadyApplied && Date.now() < coupon.expiresAt) {
        // Check minimum amount requirement
        if (state.totalAmount >= coupon.minAmount) {
          state.appliedCoupons.push(coupon);
          calculateTotals(state);
          state.error = null;
        } else {
          state.error = `ต้องซื้อครบ ${coupon.minAmount} บาทเพื่อใช้คูปองนี้`;
        }
      } else if (isAlreadyApplied) {
        state.error = 'คูปองนี้ถูกใช้แล้ว';
      } else {
        state.error = 'คูปองไม่ถูกต้องหรือหมดอายุ';
      }
    },

    // Remove coupon
    removeCoupon: (state, action) => {
      const couponCode = action.payload;
      state.appliedCoupons = state.appliedCoupons.filter(c => c.code !== couponCode);
      calculateTotals(state);
    },

    // Add to wishlist
    addToWishlist: (state, action) => {
      const productId = action.payload;
      if (!state.wishlist.includes(productId)) {
        state.wishlist.push(productId);
      }
    },

    // Remove from wishlist
    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.wishlist = state.wishlist.filter(id => id !== productId);
    },

    // Move item from wishlist to cart
    moveToCart: (state, action) => {
      const productId = action.payload;
      // Remove from wishlist
      state.wishlist = state.wishlist.filter(id => id !== productId);
      // Add to cart (will use addToCart logic)
    },

    // Set shipping address
    setShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
    },

    // Set payment method
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },

    // Process checkout (simulate)
    processCheckout: (state, action) => {
      const orderData = action.payload;
      
      const order = {
        id: `order_${Date.now()}`,
        items: [...state.items],
        totals: {
          subtotal: state.totalAmount,
          discount: state.discountAmount,
          tax: state.taxAmount,
          shipping: state.shippingCost,
          final: state.finalAmount
        },
        appliedCoupons: [...state.appliedCoupons],
        shippingAddress: state.shippingAddress,
        paymentMethod: state.paymentMethod,
        status: 'confirmed',
        createdAt: Date.now(),
        estimatedDelivery: Date.now() + (7 * 24 * 60 * 60 * 1000), // 7 days
        ...orderData
      };

      state.orderHistory.unshift(order);
      
      // Clear cart after successful checkout
      state.items = [];
      state.appliedCoupons = [];
      state.shippingAddress = null;
      state.paymentMethod = null;
      calculateTotals(state);
    },

    // Set loading state
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Add product to recently viewed
    addToRecentlyViewed: (state, action) => {
      const productId = action.payload;
      const existingIndex = state.recentlyViewed.findIndex(id => id === productId);
      
      if (existingIndex !== -1) {
        state.recentlyViewed.splice(existingIndex, 1);
      }
      
      state.recentlyViewed.unshift(productId);
      state.recentlyViewed = state.recentlyViewed.slice(0, 10);
    },

    // Update cart settings
    updateCartSettings: (state, action) => {
      state.cartSettings = { ...state.cartSettings, ...action.payload };
      calculateTotals(state);
    }
  }
});

// Export actions
export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyCoupon,
  removeCoupon,
  addToWishlist,
  removeFromWishlist,
  moveToCart,
  setShippingAddress,
  setPaymentMethod,
  processCheckout,
  setLoading,
  setError,
  clearError,
  addToRecentlyViewed,
  updateCartSettings
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartProducts = (state) => state.cart.products;
export const selectCartTotals = (state) => ({
  items: state.cart.totalItems,
  amount: state.cart.totalAmount,
  discount: state.cart.discountAmount,
  tax: state.cart.taxAmount,
  shipping: state.cart.shippingCost,
  final: state.cart.finalAmount
});
export const selectAppliedCoupons = (state) => state.cart.appliedCoupons;
export const selectAvailableCoupons = (state) => state.cart.availableCoupons;
export const selectWishlist = (state) => state.cart.wishlist;
export const selectOrderHistory = (state) => state.cart.orderHistory;
export const selectRecentlyViewed = (state) => state.cart.recentlyViewed;
export const selectCartSettings = (state) => state.cart.cartSettings;
export const selectCartError = (state) => state.cart.error;
export const selectCartLoading = (state) => state.cart.isLoading;

// Complex selectors
export const selectCartItemCount = (state) => state.cart.totalItems;
export const selectCartIsEmpty = (state) => state.cart.items.length === 0;
export const selectCartSubtotal = (state) => state.cart.totalAmount;

export const selectWishlistProducts = (state) => {
  return state.cart.wishlist.map(productId => 
    state.cart.products.find(product => product.id === productId)
  ).filter(Boolean);
};

export const selectRecentlyViewedProducts = (state) => {
  return state.cart.recentlyViewed.map(productId => 
    state.cart.products.find(product => product.id === productId)
  ).filter(Boolean);
};

export const selectProductsByCategory = (state, category) => {
  return state.cart.products.filter(product => 
    category === 'all' || product.category === category
  );
};

export const selectProductById = (state, productId) => {
  return state.cart.products.find(product => product.id === productId);
};

export const selectCartItemByProduct = (state, productId) => {
  return state.cart.items.find(item => item.productId === productId);
};

// Export reducer
export default cartSlice.reducer;
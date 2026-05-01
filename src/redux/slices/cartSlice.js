import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  /** @type {{ productId: string, title: string, price: number, mrp?: number, quantity: number }[]} */
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload || {};
      if (!product?.id) {
        return;
      }
      const id = String(product.id);
      const addQty = Math.max(1, Number(quantity) || 1);
      const row = state.items.find(i => i.productId === id);
      if (row) {
        row.quantity += addQty;
      } else {
        state.items.push({
          productId: id,
          title: String(product.title || 'Item'),
          price: Number(product.price) || 0,
          mrp:
            product.mrp != null && !Number.isNaN(Number(product.mrp))
              ? Number(product.mrp)
              : undefined,
          quantity: addQty,
        });
      }
    },
    setLineQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const id = String(productId);
      const row = state.items.find(i => i.productId === id);
      if (!row) {
        return;
      }
      const q = Math.max(0, Math.floor(Number(quantity) || 0));
      if (q === 0) {
        state.items = state.items.filter(i => i.productId !== id);
      } else {
        row.quantity = q;
      }
    },
    removeFromCart: (state, action) => {
      const id = String(action.payload);
      state.items = state.items.filter(i => i.productId !== id);
    },
    clearCart: state => {
      state.items = [];
    },
  },
});

export const { addToCart, setLineQuantity, removeFromCart, clearCart } =
  cartSlice.actions;

export const selectCartTotalQuantity = state =>
  state.cart.items.reduce((sum, line) => sum + line.quantity, 0);

export const selectCartItems = state => state.cart.items;

export default cartSlice.reducer;

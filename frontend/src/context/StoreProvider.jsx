import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { StoreContext } from "./store";
import { findProduct, variantPrice } from "../data/products";

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }) {
  const { t } = useTranslation();
  const [cart, setCart] = useState(() =>
    load("cart").filter((item) => findProduct(item?.id)),
  );
  const [wishlist, setWishlist] = useState(() => load("wishlist"));

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback(
    (id, options = {}) => {
      const product = findProduct(id);
      if (!product || product.stock === 0) return;
      const { qty = 1, storageIndex = 0, color = product.colors[0] } = options;
      const key = `${id}-${storageIndex}-${color}`;
      setCart((items) => {
        const index = items.findIndex((item) => item.key === key);
        if (index === -1)
          return [...items, { key, id, qty, storageIndex, color }];
        return items.map((item, i) =>
          i === index
            ? { ...item, qty: Math.min(item.qty + qty, product.stock) }
            : item,
        );
      });
      toast.success(t("toast.addedToCart"), { toastId: `cart-${key}` });
    },
    [t],
  );

  const changeQty = useCallback((key, delta) => {
    setCart((items) =>
      items.map((item) => {
        if (item.key !== key) return item;
        const max = findProduct(item.id).stock;
        return { ...item, qty: Math.max(1, Math.min(item.qty + delta, max)) };
      }),
    );
  }, []);

  const removeFromCart = useCallback(
    (key) => {
      setCart((items) => items.filter((item) => item.key !== key));
      toast.info(t("toast.removedFromCart"), { toastId: `rm-${key}` });
    },
    [t],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id) => {
      if (wishlist.includes(id)) {
        setWishlist(wishlist.filter((x) => x !== id));
        toast.info(t("toast.removedFromWishlist"), { toastId: `w-${id}` });
      } else {
        setWishlist([...wishlist, id]);
        toast.success(t("toast.addedToWishlist"), { toastId: `w-${id}` });
      }
    },
    [wishlist, t],
  );

  const cartLines = useMemo(
    () =>
      cart.map((item) => {
        const product = findProduct(item.id);
        const unit = variantPrice(product, item.storageIndex);
        const oldUnit = product.oldPrice
          ? variantPrice(
              { ...product, price: product.oldPrice },
              item.storageIndex,
            )
          : unit;
        return { ...item, product, unit, oldUnit };
      }),
    [cart],
  );

  const totals = useMemo(() => {
    const count = cartLines.reduce((sum, l) => sum + l.qty, 0);
    const original = cartLines.reduce((sum, l) => sum + l.oldUnit * l.qty, 0);
    const subtotal = cartLines.reduce((sum, l) => sum + l.unit * l.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 50000000 ? 0 : 150000;
    return {
      count,
      original,
      subtotal,
      discount: original - subtotal,
      shipping,
      total: subtotal + shipping,
    };
  }, [cartLines]);

  const value = {
    cartLines,
    totals,
    wishlist,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
  };
  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

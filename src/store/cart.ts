import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProduct, validAmount } from '@/data/products';

export type CartItem = {
  id: string;
  slug: string;
  optionId?: string;
  amount?: number;
  recipient: Record<string, string>;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, 'id'>) => void;
  remove: (id: string) => void;
  clear: () => void;
};

/** Позиция корзины = товар + вариант + получатель (у каждой позиции свои поля). */

/**
 * Хранится в localStorage. skipHydration: на сервере и при первом рендере
 * корзина пуста, а <StoreHydrator /> подтягивает данные после монтирования —
 * так нет hydration mismatch.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) => set((s) => ({ items: [...s.items, { ...item, id: crypto.randomUUID() }] })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'shop-cart',
      skipHydration: true,
      // Позиции удалённых товаров/тарифов и некорректные количества из старой корзины отбрасываем.
      merge: (persisted, current) => {
        const stored = (persisted as Partial<CartState> | undefined)?.items ?? [];
        const items = stored.filter((i) => {
          const p = getProduct(i.slug);
          if (!p) return false;
          if (p.quantity) return validAmount(p.quantity, i.amount) !== null;
          return p.options?.some((o) => o.id === i.optionId) ?? false;
        });
        return { ...current, items };
      },
    },
  ),
);

export const selectCount = (s: CartState) => s.items.length;
export const useCartCount = () => useCartStore(selectCount);

/** true, когда корзина подтянута из localStorage (до этого показываем скелет, а не «пусто»). */
export const useCartReady = () =>
  useSyncExternalStore(
    (cb) => useCartStore.persist.onFinishHydration(cb),
    () => useCartStore.persist.hasHydrated(),
    () => false,
  );

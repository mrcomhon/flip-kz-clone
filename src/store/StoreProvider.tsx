"use client";

import { ReactNode, useState, useEffect } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store/store";
import { hydrateFavorites } from "@/store/favoritesSlice";
import { hydrateCart } from "@/store/cartSlice";
import { parseFavorites } from "@/store/parseFavorites";
import { parseCart } from "@/store/parseCart";

type StoreProviderProps = {
  children: ReactNode;
};

const FAVORITES_KEY = "favorites";
const CART_KEY = "cart";

function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.log(error);
    return null;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log("Ошибка записи в localStorage", error);
  }
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState(makeStore);

  useEffect(() => {
    const savedFavorites = readStorage(FAVORITES_KEY);
    store.dispatch(
      hydrateFavorites(savedFavorites ? parseFavorites(savedFavorites) : []),
    );

    const savedCart = readStorage(CART_KEY);
    store.dispatch(hydrateCart(savedCart ? parseCart(savedCart) : []));

    // Пишем только то, что поменялось: избранное и корзина — разные ключи.
    let { favorites, cart } = store.getState();

    return store.subscribe(() => {
      const state = store.getState();

      if (state.favorites.value !== favorites.value) {
        writeStorage(FAVORITES_KEY, state.favorites.value);
      }

      if (state.cart.items !== cart.items) {
        writeStorage(CART_KEY, state.cart.items);
      }

      ({ favorites, cart } = state);
    });
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}

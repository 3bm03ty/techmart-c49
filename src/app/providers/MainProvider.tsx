"use client";
import { SessionProvider } from "next-auth/react";
import React, { ReactElement, ReactNode } from "react";
import Loading from "./Loading";
import CartContextProvider from "@/contexts/cartContext";
import { Provider } from "react-redux";
import { store } from "@/redux/store";

export default function MainProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <Provider store={store}>
        <CartContextProvider>
          <Loading>{children}</Loading>
        </CartContextProvider>
      </Provider>
    </SessionProvider>
  );
}

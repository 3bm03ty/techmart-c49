"use client";
import { cartContext } from "@/contexts/cartContext";
import { appState } from "@/redux/store";
import { Button } from "@base-ui/react/button";
import { ArrowRight, Loader2, Zap } from "lucide-react";
import { getToken } from "next-auth/jwt";
import { getSession, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useContext } from "react";
import { useSelector, useStore } from "react-redux";

const links = [
  {
    name: "Products",
    path: "/products",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Brands",
    path: "/brands",
  },
  {
    name: "Orders",
    path: "/allorders",
  },
  {
    name: "Cart",
    path: "/cart",
  },
];

export default function Navbar() {
  const session = useSession();

  const { numOfCartItems, isLoading } = useContext(cartContext);

  const { counter } = useSelector((state: appState) => state.counter);

  return (
    <div className="sticky top-0 z-500000 bg-white">
      <div className="bg-[#1d2c26] px-4 py-2.5 text-center text-xs tracking-wide text-white">
        Good tech. Great possibilities.{" "}
        <span className="ml-2 text-[#ceec9b]">
          Find your next everyday upgrade.
        </span>
      </div>
      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-6 sm:px-8 lg:px-12">
        <a
          href="#"
          aria-label="TechMart home"
          className="flex items-center gap-2 text-xl font-extrabold tracking-[-0.08em]"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#1d2c26] text-[#d1f391]">
            <Zap size={19} fill="currentColor" />
          </span>
          techmart<span className="text-[#63893d]">.</span> {counter}
        </a>
        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full justify-center gap-7 border-t border-[#e5e7df] pt-4 text-sm font-medium sm:order-none sm:w-auto sm:border-0 sm:pt-0"
        >
          {session.status != "loading" &&
            links
              .filter(
                (link) =>
                  !["/allorders", "/cart"].includes(link.path) ||
                  session.status === "authenticated",
              )
              .map((link) => {
                return (
                  <Link
                    href={link.path}
                    className="transition-colors relative hover:text-[#64843f]"
                  >
                    {link.name}
                    {link.name == "Cart" && (
                      <span className="absolute size-4 bg-gray-500 text-white flex justify-center items-center rounded-full bottom-full left-full">
                        {isLoading ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          numOfCartItems
                        )}
                      </span>
                    )}
                  </Link>
                );
              })}
        </nav>

        <div className="flex gap-4">
          {session.status == "unauthenticated" ? (
            <>
              <Link
                href={"/auth/signin"}
                className="transition-colors hover:text-[#64843f]"
              >
                SignIn
              </Link>
              <Link
                href={"/auth/signup"}
                className="transition-colors hover:text-[#64843f]"
              >
                Signup
              </Link>
            </>
          ) : (
            <Button onClick={() => signOut({ callbackUrl: "/auth/signin" })}>
              SignOut
            </Button>
          )}
        </div>
      </header>
    </div>
  );
}

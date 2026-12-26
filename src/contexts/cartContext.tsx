import { getUserCart } from "@/actions/getUserCartAction";
import { cartService } from "@/services/cartService";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";

export const cartContext = createContext<{
  numOfCartItems: number;
  setNumOfCartItems: Dispatch<SetStateAction<number>>;
  isLoading: boolean;
}>({
  numOfCartItems: 0,
  setNumOfCartItems: function () {},
  isLoading: false,
});

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getUserCart().then((res) => {
      setNumOfCartItems(res);
      setIsLoading(false);
    });
  }, []);

  return (
    <cartContext.Provider
      value={{ numOfCartItems, setNumOfCartItems, isLoading }}
    >
      {children}
    </cartContext.Provider>
  );
}

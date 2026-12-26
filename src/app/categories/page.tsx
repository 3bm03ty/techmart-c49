"use client";

import { Button } from "@/components/ui/button";
import {
  decrement,
  increment,
  incrementByAmount,
} from "@/redux/slices/counterSlice";
import { appState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";

export default function Categories() {
  const { counter } = useSelector((state: appState) => state.counter);
  const dispatch = useDispatch();

  return (
    <div className="my-20">
      <div className="container mx-auto">
        <h1>Categories</h1>
        <Button onClick={() => dispatch(increment())} className={"mx-3"}>
          Increment
        </Button>
        {counter}
        <Button onClick={() => dispatch(decrement())} className={"mx-3"}>
          Decrement
        </Button>
        <Button
          onClick={() => dispatch(incrementByAmount(5))}
          className={"mx-3"}
        >
          Increment By 5
        </Button>
      </div>
    </div>
  );
}

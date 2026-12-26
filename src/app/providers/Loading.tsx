import { useSession } from "next-auth/react";
import React, { ReactNode } from "react";

export default function Loading({ children }: { children: ReactNode }) {
  const session = useSession();
  return session.status == "loading" ? "Loading..." : children;
}

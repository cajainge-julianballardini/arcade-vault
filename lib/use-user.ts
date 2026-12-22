"use client";

import { useSyncExternalStore } from "react";
import { getUser, setUser, subscribeUser } from "./storage";

const getServerUser = () => null;

export function useUser() {
  const user = useSyncExternalStore(subscribeUser, getUser, getServerUser);
  return { user, setUser };
}

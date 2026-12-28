import { create } from "zustand";
import type { CartLine } from "./cart";
/** Not persisted: drawer state and the last removed line, for undo. */
export const useUI = create<{ drawer: boolean; removed: CartLine | null; setDrawer: (b: boolean) => void; setRemoved: (l: CartLine | null) => void }>((set) => ({
  drawer: false, removed: null, setDrawer: (drawer) => set({ drawer, ...(drawer ? {} : { removed: null }) }), setRemoved: (removed) => set({ removed }),
}));

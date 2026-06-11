import { createContext, useContext } from "react";

// { cIn, cOut } — hover handlers for the custom cursor, no-op fallback.
export const CursorContext = createContext({ cIn: () => {}, cOut: () => {} });
export const useCursor = () => useContext(CursorContext);

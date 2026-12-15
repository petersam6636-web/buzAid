
import { createContext } from "react";


export type AppContextType = null | {
  userId: string;
  setUserId: (userId: string) => void;
};

export const AppContext = createContext<AppContextType | null>(null);


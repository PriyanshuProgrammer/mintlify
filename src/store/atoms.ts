import { atom } from "jotai";
// atom interfaces
interface User {
  name: string;
  email: string;
}
// atoms
export const user = atom<User | undefined>(undefined);

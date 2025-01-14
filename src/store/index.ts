import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { User, Wallet, Transaction } from './models';

interface GlobalState {
  user: User;
  wallet: Wallet;
  transactions: Transaction[];
  updateUser: (value: string) => void;
}

export const useGlobalStore = create<GlobalState>()(
  persist(
    devtools(
      immer(set => ({
        user: new User(),
        wallet: new Wallet(),
        transactions: [],

        updateUser(value: string) {
          set((state: GlobalState) => {
            state.user.name = value;
          });
        },
      })),
    ),
    {
      name: 'globalStore',
      partialize: state => ({ user: state.user }),
    },
  ),
);

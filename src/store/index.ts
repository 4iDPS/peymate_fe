import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { User, Wallet, Transaction } from './models';

interface GlobalState {
  user: User;
  wallet: Wallet;
  transactions: Transaction[];

  // user related functions
  updateUser: (value: string) => void;

  // wallet related functions
  updateWallet: (value: { address: string }) => void;
  resetWallet: () => void;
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

        updateWallet({ address }: { address: string }) {
          set((state: GlobalState) => {
            state.wallet.address = address;
          });
        },

        resetWallet() {
          set((state: GlobalState) => {
            state.wallet.address = '';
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

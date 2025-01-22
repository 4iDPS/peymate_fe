import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { User, Wallet, Transaction } from './models';

interface GlobalState {
  user: User | null;
  wallet: Wallet;
  transactions: Transaction[];

  //* user related functions
  userActions: {
    setUser: (value: User) => void;
  };

  // wallet related functions
  updateWallet: (value: { address: string }) => void;
  resetWallet: () => void;
}

export const useGlobalStore = create<GlobalState>()(
  persist(
    devtools(
      immer(set => ({
        user: null,
        wallet: new Wallet(),
        transactions: [],

        userActions: {
          setUser: (value: User) => {
            set((state: GlobalState) => {
              state.user = value;
            });
          },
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

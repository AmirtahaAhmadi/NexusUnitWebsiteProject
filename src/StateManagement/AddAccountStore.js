import { create } from "zustand";

const AddAccountStore = create((set) => ({
  addAccountStatus: false,
  setAddAccountStatus: (t) => set({ addAccountStatus: t }),
}));

export default AddAccountStore;

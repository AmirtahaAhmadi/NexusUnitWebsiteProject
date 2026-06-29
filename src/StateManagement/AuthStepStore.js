import { create } from "zustand";

const AuthStepStore = create((set) => ({
  Step: 1,
  twoStepAuth: false,
  phoneOrGmail: '',
  password: 0,
  setStep: (n) => set({ Step: n }),
  setTwoStepAuth: (t) => set({ twoStepAuth: t }),
  setPhoneOrGmail: (g) => set({ twoStepAuth: g }),
  setPassword: (p) => set({ password: p }),
}));

export default AuthStepStore;

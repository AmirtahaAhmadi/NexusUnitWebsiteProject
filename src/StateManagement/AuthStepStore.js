import { create } from "zustand";

const AuthStepStore = create((set) => ({
  Step: 1,
  authStatus: "login",
  twoStepAuth: false,
  phoneOrGmail: 0,
  password: 0,
  setStep: (n) => set({ Step: n }),
  setAuthStatus: (m) => set({ authStatus: m }),
  setTwoStepAuth: (t) => set({ twoStepAuth: t }),
  setPhoneOrGmail: (g) => set({ phoneOrGmail: g }),
  setPassword: (p) => set({ password: p }),
}));

export default AuthStepStore;

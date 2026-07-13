import { create } from "zustand";

const UserInfoRenderCountStore = create((set) => ({
  renderCount: 0,
  setRenderCount: () =>
    set((state) => ({ renderCount: state.renderCount + 1 })),
}));

export default UserInfoRenderCountStore;

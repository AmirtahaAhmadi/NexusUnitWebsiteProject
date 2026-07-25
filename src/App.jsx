import { RouterProvider } from "react-router-dom";
import router from "./router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useDarkMode from "./Hooks/useDarkMode";

function App() {
  const { isDarkOn } = useDarkMode();

  return (
    <>
      <ToastContainer
        position="top-right"
        rtl={true}
        theme={isDarkOn ? "dark" : "light"}
      />
      <RouterProvider router={router} />
    </>
  );
}

export default App;

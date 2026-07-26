import { RouterProvider } from "react-router-dom";
import router from "./router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useDarkMode from "./Hooks/useDarkMode";
import { useEffect } from "react";
import { App as CapApp } from "@capacitor/app";

function App() {
  const { isDarkOn } = useDarkMode();

  useEffect(() => {
    const setupDeepLink = async () => {
      CapApp.addListener('appUrlOpen', (data) => {
        const slug = data.url.split('com.nexusunit.app://').pop();
        if (slug) {
          router.navigate(slug);
        }
      });

      const launchUrl = await CapApp.getLaunchUrl();
      if (launchUrl?.url) {
        const slug = launchUrl.url.split('com.nexusunit.app://').pop();
        if (slug) {
          router.navigate(slug);
        }
      }
    };

    setupDeepLink();
  }, []);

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

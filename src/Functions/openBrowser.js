import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';

const openBrowser = async (url) => {
  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url });
  } else {
    window.open(url, '_blank');
  }
};

export default openBrowser;

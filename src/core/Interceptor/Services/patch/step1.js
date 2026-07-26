import { Capacitor } from "@capacitor/core";
import apiClient from "../../interceptor";

const step1 = (reserveId) => {
  const isNative = Capacitor.isNativePlatform();
  const callbackUrl = isNative
    ? `com.nexusunit.app://step1/callback/${reserveId}`
    : `${window.location.origin}/step1/callback/${reserveId}`;

  return apiClient.patch(
    `/NewVersion/CoursePayment/StepOneToPay/${reserveId}`,
    {
      callbackUrl: callbackUrl,
    },
  );
};

export default step1;

import React from "react";
import { Mic, MicOff } from "lucide-react";

const VoiceAssistantButton = ({
  listening,
  toggleListening,
  isMicrophoneAvailable,
  browserSupportsSpeechRecognition,
}) => {
  console.log({
    listening,
    toggleListening,
    isMicrophoneAvailable,
    browserSupportsSpeechRecognition,
  });
  // if (!browserSupportsSpeechRecognition) return null;
  // console.log("Speech Recognition is not supported");

  return (
    <button
      type="button"
      onClick={toggleListening}
      title={
        !isMicrophoneAvailable
          ? "دسترسی به میکروفون مسدود است"
          : listening
            ? "خاموش کردن دستیار صوتی"
            : "روشن کردن دستیار صوتی"
      }
      className="fixed bottom-10 left-15 z-[10000] flex h-9 w-9 items-center justify-center rounded-lg bg-custom-blue-1 shadow-[0px_0px_10px_0px_#1f8be4] transition-all duration-150 cursor-pointer hover:bg-custom-blue-2 hover:-translate-y-1"
    >
      {listening ? (
        <Mic size={20} className="text-white" />
      ) : (
        <MicOff size={20} className="text-white" />
      )}
    </button>
  );
};

export default VoiceAssistantButton;

import { Outlet } from "react-router-dom";
import ScrollToTopButton from "../Components/ScrollToTopButton";
import VoiceAssistantButton from "../Components/VoiceAssistantButton";
import useVoiceAssistant from "../Hooks/VoiceAssistant";

const MainLayout = () => {
  const voiceAssistant = useVoiceAssistant();

  return (
    <>
      <Outlet />

      <VoiceAssistantButton
        listening={voiceAssistant.listening}
        toggleListening={voiceAssistant.toggleListening}
        browserSupportsSpeechRecognition={
          voiceAssistant.browserSupportsSpeechRecognition
        }
        isMicrophoneAvailable={voiceAssistant.isMicrophoneAvailable}
      />

      <ScrollToTopButton />
    </>
  );
};

export default MainLayout;

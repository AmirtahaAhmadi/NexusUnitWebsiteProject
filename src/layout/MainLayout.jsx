import { Outlet } from "react-router-dom";
import ScrollToTopButton from "../Components/ScrollToTopButton";
import VoiceAssistantButton from "../Components/VoiceAssistantButton";
import useVoiceAssistant from "../Hooks/VoiceAssistant";
import VoiceAssistantHelpButton from "../components/Voiceassistanthelpbutton ";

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

      <VoiceAssistantHelpButton />
      <ScrollToTopButton />
    </>
  );
};

export default MainLayout;

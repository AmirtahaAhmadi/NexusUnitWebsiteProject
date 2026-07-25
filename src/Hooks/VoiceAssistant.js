import { useNavigate } from "react-router-dom";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const useVoiceAssistant = () => {
  const navigate = useNavigate();

  const commands = [
    {
      command: ["*برو صفحه ی خانه*", "*خانه*", "*صفحه اصلی*"],
      callback: () => navigate("/"),
      isFuzzyMatch: true,
      fuzzyMatchingThreshold: 0.6,
    },
    {
      command: ["*برو صفحه ی دوره ها*", "*دوره ها*", "*دوره‌ها*"],
      callback: () => navigate("/courses"),
      isFuzzyMatch: true,
      fuzzyMatchingThreshold: 0.6,
    },
    {
      command: ["*برو صفحه ی اساتید*", "*اساتید*", "*معلم*"],
      callback: () => navigate("/teacher"),
      isFuzzyMatch: true,
      fuzzyMatchingThreshold: 0.6,
    },
    {
      command: ["* برو صفحه ی اخبار ها*", "*اخبار ها*"],
      callback: () => navigate("/blog"),
      isFuzzyMatch: true,
      fuzzyMatchingThreshold: 0.6,
    },
    {
      command: ["* برو  صفحه تماس با ما* ", "*تماس با ما*"],
      callback: () => navigate("/ContactUs"),
      isFuzzyMatch: true,
      fuzzyMatchingThreshold: 0.6,
    },
    {
      command: ["*برو داشبورد*", "*داشبورد*"],
      callback: () => navigate("/dashboard"),
      isFuzzyMatch: true,
      fuzzyMatchingThreshold: 0.6,
    },
  ];

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
    isMicrophoneAvailable,
  } = useSpeechRecognition({ commands });

  const startListening = () =>
    SpeechRecognition.startListening({
      continuous: true,
      language: "fa-IR",
    });

  const stopListening = () => SpeechRecognition.stopListening();

  const toggleListening = () => {
    if (listening) {
      stopListening();
    } else {
      resetTranscript();
      startListening();
    }
  };

  return {
    transcript,
    listening,
    browserSupportsSpeechRecognition,
    isMicrophoneAvailable,
    toggleListening,
    startListening,
    stopListening,
    resetTranscript,
  };
};

export default useVoiceAssistant;

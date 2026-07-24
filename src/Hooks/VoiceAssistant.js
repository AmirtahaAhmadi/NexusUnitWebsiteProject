import { useNavigate } from "react-router-dom";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const useVoiceAssistant = () => {
  const navigate = useNavigate();

  const commands = [
    {
      command: ["home", "go home", "open home", "صفحه اصلی", "خانه"],
      callback: () => navigate("/"),
    },

    {
      command: ["courses", "course", "دوره ها", "دوره‌ها", "برو دوره ها"],
      callback: () => navigate("/courses"),
    },

    {
      command: ["teacher", "teachers", "استاد", "اساتید", "برو اساتید"],
      callback: () => navigate("/teacher"), 
    },

    {
      command: ["blog", "news", "اخبار", "مقالات"],
      callback: () => navigate("/blog"),
    },

    {
      command: ["contact", "contact us", "تماس", "تماس با ما"],
      callback: () => navigate("/ContactUs"), 
    },

    {
      command: ["dashboard", "profile", "داشبورد", "پروفایل"],
      callback: () => navigate("/dashboard"), 
    },

    {
      command: ["login", "ورود", "لاگین"],
      callback: () => navigate("/auth"), 
    },

    {
      command: ["register", "signup", "ثبت نام"],
      callback: () => navigate("/auth"),
    },

    {
      command: ["back", "برگرد"],
      callback: () => navigate(-1),
    },

    {
      command: ["scroll up", "برو بالا"],
      callback: () =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        }),
    },

    {
      command: ["scroll down", "برو پایین"],
      callback: () =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        }),
    },

    {
      command: ["stop", "خاموش", "توقف"],
      callback: () => SpeechRecognition.stopListening(),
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

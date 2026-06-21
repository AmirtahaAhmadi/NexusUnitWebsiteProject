import React, { useEffect, useState } from "react";
import FormStatus from "../components/AuthComponents/FormStatus";
import Header from "../Components/LandingPage/LandingPageComponents/Header";
import { useNavigate } from "react-router-dom";

const AuthLayout = () => {
  const [Status, setStatus] = useState("login");
  const [Step, setStep] = useState(1);
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [])
  const navigate = useNavigate();
  const handleNavigation = () => {
    navigate('/')
  }
  return (
    <>
      <Header />
      <div className="w-full h-153.75 fixed flex justify-center z-200" dir="rtl">
        <div onClick={() => { handleNavigation() }} className="w-full h-full fixed top-0 bg-custom-black-2 backdrop-blur-sm z-220" />
        <div className="fixed top-35 z-250 flex flex-col items-center rounded-3xl">
          <FormStatus
            Status={Status}
            setStatus={setStatus}
            Step={Step}
            setStep={setStep}
          />
        </div>
      </div>
    </>
  );
};

export default AuthLayout;

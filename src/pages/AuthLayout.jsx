import React, { useState } from "react";
import FormStatus from "../components/AuthComponents/FormStatus";
import { useParams } from "react-router-dom";

const AuthLayout = () => {
  const { code } = useParams();
  console.log("code از URL:", code);
  const [Status, setStatus] = useState(code ? "ForgetPassWord" : "login"); // ← اینجا تغییر کرد
  const [Step, setStep] = useState(1);

  return (
    <>
      <div className="w-full h-153.75 border-4 border-amber-200" dir="rtl">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex flex-col justify-center items-center">
          <FormStatus
            Status={Status}
            setStatus={setStatus}
            Step={Step}
            setStep={setStep}
            resetCode={code}
          />
        </div>
      </div>
    </>
  );
};

export default AuthLayout;

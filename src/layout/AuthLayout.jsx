import React, { useState } from "react";
import FormStatus from "../components/AuthComponents/FormStatus";

const AuthLayout = () => {
  const [Status, setStatus] = useState("login");
  const [Step, setStep] = useState(1);

  return (
    <>
      <div className="w-full h-[615px] border-4 border-amber-200  " dir="rtl">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40  flex flex-col justify-center items-center">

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

import React from "react";
import Login from "./Login";
import ForgetPassWord from "./ForgetPassWord";
import SingUp from "./SingUp";
const FormStatus = ({ Status, setStatus, Step, setStep, resetCode, twoStepAuth, setTwoStepAuth, phoneOrGmail, setPhoneOrGmail, password, setPassword }) => {
  return (
    <>
      <div className="w-105 max-[520px]:w-full h-fit px-6 max-[420px]:px-3 flex flex-col flex-wrap bg-white-100 dark:bg-custom-gray-6 rounded-2xl mx-auto">
        {Status === "login" && (
          <Login
            setStatus={setStatus}
            Step={Step}
            setStep={setStep}
            twoStepAuth={twoStepAuth}
            setTwoStepAuth={setTwoStepAuth}
            phoneOrGmail={phoneOrGmail}
            setPhoneOrGmail={setPhoneOrGmail}
            password={password}
            setPassword={setPassword}
          />
        )}{" "}
        {Status === "ForgetPassWord" && (
          <ForgetPassWord
            setStatus={setStatus}
            Step={Step}
            setStep={setStep}
            resetCode={resetCode}
          />
        )}{" "}
        {Status === "SignUp" && (
          <SingUp setStatus={setStatus} Step={Step} setStep={setStep} />
        )}{" "}
      </div>
    </>
  );
};

export default FormStatus;

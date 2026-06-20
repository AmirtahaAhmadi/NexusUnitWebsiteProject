import React from "react";
import Login from "./Login";
import ForgetPassWord from "./ForgetPassWord";
import SingUp from "./SingUp";
const FormStatus = ({ Status, setStatus, Step, setStep, resetCode }) => {
  return (
    <>
      <div className="flex flex-col flex-wrap  w-105 h-fit bg-white rounded-2xl max-w-87.5 max-md:max-w-75 sm:max-w-105 mx-auto sm:px-6 dark:bg-custom-gray-6">
        {Status === "login" && (
          <Login setStatus={setStatus} Step={Step} setStep={setStep} />
        )}{" "}
        {Status === "ForgetPassWord" && (
          <ForgetPassWord
            setStatus={setStatus}
            Step={Step}
            setStep={setStep}
            resetCode={resetCode}
          />
        )}{" "}
        {Status === "SingUp" && (
          <SingUp setStatus={setStatus} Step={Step} setStep={setStep} />
        )}{" "}
      </div>
    </>
  );
};

export default FormStatus;

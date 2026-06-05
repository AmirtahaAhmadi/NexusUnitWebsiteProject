import React from "react";
import Login from "./Login";
import ForgetPassWord from "./ForgetPassWord";
import SingUp from "./SingUp";
const FormStatus = ({ Status, setStatus, Step, setStep }) => {
  return (
    <>
      <div className="flex flex-col flex-wrap  w-105 h-122.5 bg-white rounded-[16px] max-w-[350px] max-md:max-w-[300px] sm:max-w-105 mx-auto sm:px-6 " >
        {Status === "login" && (
          <Login setStatus={setStatus} Step={Step} setStep={setStep} />
        )}{" "}
        {Status === "ForgetPassWord" && (
          <ForgetPassWord setStatus={setStatus} Step={Step} setStep={setStep} />
        )}{" "}
        {Status === "SingUp" && (
          <SingUp setStatus={setStatus} Step={Step} setStep={setStep} />
        )}{" "}
      </div>
    </>
  );
};

export default FormStatus;

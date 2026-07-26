import React, { useEffect } from "react";
import FormStatus from "../components/AuthComponents/FormStatus";
import Header from "../Components/LandingPage/LandingPageComponents/Header";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import AuthStepStore from "../StateManagement/AuthStepStore";

const AuthLayout = () => {
  const { code } = useParams();
  // console.log("code از URL:", code);
  // const [Status, setStatus] = useState(code ? "ForgetPassWord" : "login"); // ← اینجا تغییر کرد
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [])

  const { Step, authStatus, twoStepAuth, phoneOrGmail, password, setStep, setAuthStatus, setTwoStepAuth, setPhoneOrGmail, setPassword } = AuthStepStore();

  useEffect(() => {
    if (!twoStepAuth) {
      setStep(1)
    }
    if (code) {
      setAuthStatus("ForgetPassWord")
    }
    // console.log(authStatus)
  }, [])
  const navigate = useNavigate();
  const handleNavigation = () => {
    navigate('/')
  }
  return (
    <>
      <Header />
      <div className="w-full h-153.75 fixed flex justify-center z-200">
        <div onClick={() => {
          handleNavigation()
          setStep(1)
          setAuthStatus('login')
        }} className="w-full h-full fixed top-0 bg-custom-black-2 backdrop-blur-sm z-220" />
        <div className="max-[520px]:w-full fixed top-35 z-250 flex flex-col items-center rounded-3xl">
          <FormStatus
            Status={authStatus}
            setStatus={setAuthStatus}
            Step={Step}
            setStep={setStep}
            resetCode={code}
            twoStepAuth={twoStepAuth}
            setTwoStepAuth={setTwoStepAuth}
            phoneOrGmail={phoneOrGmail}
            setPhoneOrGmail={setPhoneOrGmail}
            password={password}
            setPassword={setPassword}
          />
        </div>
      </div>
    </>
  );
};

export default AuthLayout;

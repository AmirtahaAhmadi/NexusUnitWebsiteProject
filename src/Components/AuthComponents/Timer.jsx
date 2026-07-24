import React, { useState, useEffect } from "react";

function OtpTimer() {
  const initialTime = 120;
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    setTimeLeft(initialTime);
    setIsTimerRunning(true);
  }, []);

  useEffect(() => {
    if (isTimerRunning && timeLeft > 0) {
      const timerId = setTimeout(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);

      return () => clearTimeout(timerId);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
      console.log("Timer finished!");
    }
  }, [isTimerRunning, timeLeft]);

  const startTimer = () => {
    setTimeLeft(initialTime);
    setIsTimerRunning(true);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(remainingSeconds).padStart(2, "0");
    return `${formattedMinutes}:${formattedSeconds}`;
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {isTimerRunning ? (
        <p className=" flex justify-center  text-[#2196f3]">
          {" "}
          {formatTime(timeLeft)}
        </p>
      ) : (
        <button
          onClick={startTimer}
          className=" text-custom-blue-1 flex justify-center items-center cursor-pointer"
        >
          ارسال مجدد کد
        </button>
      )}
    </div>
  );
}

export default OtpTimer;

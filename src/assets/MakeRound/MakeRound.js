export const ToRound = (number) => {
  const cleanNumber = Math.round(number * 10) / 10;

  return cleanNumber;
};

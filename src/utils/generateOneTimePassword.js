const generateOneTimePassword = (length) => {
  let randomDigits = "";
  for (let i = 0; i < length; i++) {
    const digit = Math.floor(Math.random() * 10);
    randomDigits += digit;
  }
  return randomDigits.toString();
};

export default generateOneTimePassword;

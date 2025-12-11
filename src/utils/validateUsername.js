const validateUsername = (username) => {
  const usernameRegex = /^(?!.*[_.]{2})(?![_.])(?!.*[_.]$)[a-zA-Z0-9._]{3,20}$/;

  if (!username) {
    return { isValid: false, message: "Username is required." };
  }

  if (!usernameRegex.test(username)) {
    return {
      isValid: false,
      message:
        "Username must be 3-20 characters, contain letters, numbers, underscores, or dots, and cannot start or end with a dot/underscore or have consecutive dots/underscores.",
    };
  }

  return { isValid: true, message: "Username is valid." };
};

export default validateUsername;

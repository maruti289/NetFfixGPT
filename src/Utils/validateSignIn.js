export const validateSignIn = (email, password) => {
  const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePasword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password,
    );

  if (!validateEmail) return "Email is not Validated";
  if (!validatePasword) return "Password is not validated";

  return null;
};

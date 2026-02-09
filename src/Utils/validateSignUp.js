export const validateSignUp = (FullName, email, password) => {
  const valiadteFullNameSignIn = /^[A-Za-z]+(\s[A-Za-z]+)*$/.test(FullName);

  const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePasword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password,
    );

  if (!valiadteFullNameSignIn) return "Full Name is not valid";
  if (!validateEmail) return "Email is not Valid";
  if (!validatePasword) return "Password is not Valid";

  return null;
};

import { useRef, useState } from "react";
import { validateSignUp } from "../Utils/validateSignUp.js";
import { validateSignIn } from "../Utils/validateSignIn.js";
const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  //For Validation
  // const [FullName, setFullName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  const FullName = useRef();
  const email = useRef();
  const password = useRef();

  const handleSignIn = () => {
    const message = validateSignIn(email.current.value, password.current.value);
    setErrorMessage(message);
  };

  const handleSignUp = () => {
    const message = validateSignUp(
      FullName.current.value,
      email.current.value,
      password.current.value,
    );
    setErrorMessage(message);
  };
  const handleSignInSignUp = () => {
    setIsSignInForm(!isSignInForm);
    setErrorMessage(null);
  };
  return (
    <div className="relative min-h-screen flex justify-center items-center">
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        className="absolute w-lg   p-6 bg-black/70 rounded-lg backdrop-blur-xs text-white text-bold"
      >
        <h1 className="text-3xl pb-3">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            // value={FullName}
            // onChange={(e) => setFullName(e.target.value)}
            ref={FullName}
            className="w-full  p-5 mb-3 font-bold border rounded-lg border-red-600 placeholder-white focus:outline-none focus:ring-2 focus:ring-red-600  "
            type="text"
            placeholder="Full Name"
          />
        )}
        <input
          // value={email}
          // onChange={(e) => setEmail(e.target.value)}
          ref={email}
          className="w-full  p-5 mb-3 font-bold border rounded-lg border-red-600 placeholder-white focus:outline-none focus:ring-2 focus:ring-red-600  "
          type="email"
          placeholder="Email or Phone Number"
        />
        <input
          // value={password}
          // onChange={(e) => setPassword(e.target.value)}
          ref={password}
          className="w-full  p-5 mb-3 font-bold  rounded-lg  border  border-red-600 placeholder-white focus:outline-none focus:ring-2 focus:ring-red-600  "
          type="password"
          placeholder="Password"
        />
        <p className="text-lg font-bold text-red-700">{errorMessage}</p>
        <button
          onClick={isSignInForm ? handleSignIn : handleSignUp}
          className="w-full p-5 mr-4 font-bold border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 "
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p
          onClick={handleSignInSignUp}
          className="m-2 p-3 font-bold rounded-lg cursor-pointer"
        >
          {isSignInForm
            ? "New to Netflix?🤩 Sign Up"
            : "Already Member!🥳 Sign In"}
        </p>
      </form>
    </div>
  );
};
export default Login;

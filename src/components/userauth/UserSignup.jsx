import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { FaGoogle } from "react-icons/fa6";
import { auth } from "../../lib/firebase";

const googleProvider = new GoogleAuthProvider();

// onAuthStateChanged(auth, (user) => {
//   console.log(user);
// });

const UserSignup = () => {
  // const [inputValues, setInputValues] = useState({
  //   password: "",
  //   email: "",
  // });

  // const createUser = () => {
  //   createUserWithEmailAndPassword(
  //     auth,
  //     inputValues.email,
  //     inputValues.password
  //   ).then((value) => console.log(value));
  //   setInputValues({
  //     password: "",
  //     email: "",
  //   });
  // };

  const signupWihtGoogle = async () => {
    console.log("sign in with google");
    await signInWithPopup(auth, googleProvider);
  };

  // const handleChange = (e) => {
  //   setInputValues({
  //     ...inputValues,
  //     [e.target.name]: e.target.value,
  //   });
  // };

  // console.log(inputValues);

  return (
    <div className="text-amber-50 flex items-center justify-center  h-screen">
      {/* <div
        className="  flex items-center justify-around
      rounded-lg flex-col  p-8 gap-4 bg-primary-light w-md"
      >
        <h1 className="text-3xl ">Sign In</h1>
        <div className="flex flex-col w-full">
          <label>Email</label>
          <input
            type="email"
            placeholder="enter email.."
            name="email"
            onChange={handleChange}
            className="border-b-2 border-secondary p-2 rounded-md outline-none focus:border-tertiary"
          />
        </div>
        <div className="flex flex-col w-full">
          <label>Password</label>
          <input
            type="password"
            placeholder="enter password.."
            name="password"
            onChange={handleChange}
            className="border-b-2 border-secondary p-2 rounded-md outline-none focus:border-tertiary"
          />
        </div>

        <button
          className="mt-10 cursor-pointer px-4 py-2 bg-secondary/10 rounded-md hover:bg-secondary/20 hover:text-tertiary"
          onClick={createUser}
        >
          Sign in
        </button> */}
      <p className="text-gray-500 text-lg flex flex-col items-center gap-1.5 bg-primary-light p-4 w-xl h-20 rounded-md">
        sign in with:
        <button
          onClick={() => signupWihtGoogle()}
          className="hover:text-tertiary cursor-pointer"
        >
          <FaGoogle />
        </button>
      </p>
    </div>
    // </div>
  );
};

export default UserSignup;

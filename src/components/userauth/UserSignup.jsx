import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, updateProfile } from "firebase/auth";
import { FaGoogle } from "react-icons/fa6";
import { auth } from "../../lib/firebase";
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';

const googleProvider = new GoogleAuthProvider();

const UserSignup = ({ login }) => {
  const navigate = useNavigate();
  const [inputValues, setInputValues] = useState({
    password: "",
    email: "",
    name: "",
  });


  const [error, setError] = useState(null);

  const createUser = () => {
    if (!inputValues.name) {
      setError("Pleae enter Name")
      return;
    }

    createUserWithEmailAndPassword(
      auth,
      inputValues.email,
      inputValues.password
    ).then(async (value) => {
      console.log(value)
      await updateProfile(value.user, {
        displayName: inputValues.name,
      })
      navigate('/', { replace: true })
    }).catch((error) => {
      switch (error.code) {
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;
        case "auth/email-already-in-use":
          setError("This email is already registered. Please log in.");
          break;
        case "auth/weak-password":
          setError("Password should be at least 6 characters.");
          break;
        default:
          setError(error.message);
      }
    }
    );
  };

  const signInUser = () => {
    signInWithEmailAndPassword(auth, inputValues.email, inputValues.password)
      .then((value) => {
        console.log(value)
        navigate('/', { replace: true })
      }).catch((error) => {
        if (error.code === "auth/invalid-credential") {
          setError("invalid credential")
        } else {
          setError(error.message);
        }
      })
  }


  const signupWihtGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/', { replace: true })
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('Something went wrong. Please try again later');
      }
    }
  };

  const handleChange = (e) => {
    setInputValues({
      ...inputValues,
      [e.target.name]: e.target.value,
    });
  };

  console.log(inputValues);

  return (
    <div className="w-screen flex items-center justify-center  h-screen">
      <div
        className="  flex items-center justify-around
      rounded-lg flex-col  p-8 gap-4 bg-secondary/80 w-md border-2 border-gray-200"
      >
        <h1 className="text-3xl ">{login ? "Login" : "Sign Up"}</h1>
        {
          !login &&
          <div className="flex flex-col w-full">
            <label>Name</label>
            <input
              type="text"
              placeholder="enter name.."
              name="name"
              onChange={handleChange}
              className="border-b-2 border-secondary bg-white p-2 rounded-md outline-none focus:border-primary"
            />
          </div>
        }
        <div className="flex flex-col w-full">
          <label>Email</label>
          <input
            type="email"
            placeholder="enter email.."
            name="email"
            onChange={handleChange}
            className="border-b-2 border-secondary p-2 rounded-md outline-none bg-white focus:border-primary"
          />
        </div>
        <div className="flex flex-col w-full">
          <label>Password</label>
          <input
            type="password"
            placeholder="enter password.."
            name="password"
            onChange={handleChange}
            className="border-b-2 border-secondary bg-white p-2 rounded-md outline-none focus:border-primary"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          className="mt-10 cursor-pointer px-4 py-2 text-white bg-primary rounded-md hover:bg-primary/30 hover:text-primary"
          onClick={login ? signInUser : createUser}
        >
          {login ? "Login" : "Sign Up"}
        </button>
        <p className="text-[13px]  text-gray-400 mt-2">
          {login ? "New user create account" : " Already have an account?"}
          <Link
            className=" bg-gradient-to-r ml-2 font-semibold from-emerald-300 to-indigo-400  bg-clip-text text-transparent underline"
            to={login ? "/signup" : "/login"} >{login ? "Sign Up" : "Login"}
          </Link>
        </p>
        <p >or</p>

        <p className="text-gray-400">sign in with:</p>
        <button
          onClick={() => signupWihtGoogle()}
          className="text-primary cursor-pointer"
        > <FaGoogle />
        </button>

      </div>
    </div>
  );
};

export default UserSignup;

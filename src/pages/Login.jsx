import { useContext, useState } from "react";
import { FaFacebook, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { DataContext } from "../providers/DataProvider";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const btnStyle = "btn h-auto w-full text-[#666666] rounded px-6  mb-4 flex gap-2 py-2 min-h-min border bg-white"
const inputStyle = "input h-8 rounded p-2 text-base input-bordered placeholder:text-base placeholder:font-normal font-yantramanav w-full outline-none focus:outline-none focus:border-primaryColor transition-all duration-150 bg-gray-50 focus:bg-white";

const Login = () => {
  const { setLoginModal, googleSignIn, githubSignIn, loginUser, setLoading } = useContext(DataContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleSignIn = async () => {
    try {
      const credential = await googleSignIn();
      console.log(credential.user)
      Swal.fire({
        position: "top-right",
        icon: "success",
        title: `User registered as: ${credential.user.displayName}`,
        showConfirmButton: false,
        timer: 3000
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      document.getElementById('login_modal').close();
    }
  }

  const handleGithubSignIn = () => {
    githubSignIn()
      .then(Credential => {
        console.log(Credential.user)
        document.getElementById('login_modal').close();
      })
      .catch(err => console.log(err))
    document.getElementById('login_modal').close();
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const credential = await loginUser(email, password);
      console.log(credential);
      Swal.fire({
        position: "top-right",
        icon: "success",
        title: `User registered as: ${credential.user.displayName}`,
        showConfirmButton: false,
        timer: 3000
      });
    } catch (error) {
      console.log(error);
    } finally {
      document.getElementById('login_modal').close();
      e.target.reset();
    }
  }

  return (
    <div className="w-[490px] p-8 mx-auto bg-green-50">
      <div className="bg-bgPrimary w-[490px] -ml-8 -mt-8 mb-5">
        <img src="images/logo.png" className="mx-auto py-2" />
      </div>
      <h2 className="text-xl text-center font-bold mb-4">Great to see you here!</h2>
      <button className={btnStyle} onClick={handleGoogleSignIn}>
        <FcGoogle className="text-xl" />
        <p className="text-sm font-semibold">Continue with Google</p>
      </button>
      <button className={btnStyle} onClick={handleGithubSignIn}>
        <FaGithub className="text-xl text-black" />
        <p className="text-sm font-semibold">Continue with GitHub</p>
      </button>
      <button className={btnStyle}>
        <FaFacebook className="text-xl text-blue-700" />
        <p className="text-sm font-semibold">Continue with Facebook</p>
      </button>
      <div className="flex items-center gap-5 my-5">
        <div className="h-0 border flex-1" />
        <p>or</p>
        <div className="h-0 border flex-1" />
      </div>
      <form onSubmit={handleLogin}>
        <label className="form-control w-full  mb-6">
          <div className="label">
            <span className="label-text leading-none font-semibold">Email</span>
          </div>
          <input
            type="email"
            placeholder="..."
            required
            onChange={e => setEmail(e.target.value)}
            className={inputStyle} />
        </label>
        <label className="form-control w-full mb-1">
          <div className="label">
            <span className="label-text leading-none font-semibold">Password</span>
          </div>
          <input
            type="password"
            placeholder="..."
            required
            onChange={e => setPassword(e.target.value)}
            className={inputStyle} />
        </label>
        <button
          type="submit"
          className={"btn text-white font-bold bg-primaryColor h-8 my-5 rounded p-2 text-base font-yantramanav w-full hover:bg-[#2e4900]"}>
          Sign In 
        </button>
      </form>
      <p className="text-[#7c7c7d] font-normal text-center text-base">New Here?&nbsp;&nbsp;
        <span
          className="underline text-primaryColor cursor-pointer "
          onClick={() => setLoginModal(false)}
        >Create a PLACEit account.</span>
      </p>
    </div>
  );
};

export default Login;
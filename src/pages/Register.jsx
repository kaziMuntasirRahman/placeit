import { useContext, useState } from "react";
import { FaFacebook, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { DataContext } from "../providers/DataProvider";
import Swal from "sweetalert2";

const btnStyle = "btn h-auto w-full text-[#666666] rounded px-6  mb-4 flex gap-2 py-2 min-h-min border bg-white"
const inputStyle = "input h-8 rounded p-2 text-base input-bordered placeholder:text-base placeholder:font-normal font-yantramanav w-full outline-none focus:outline-none focus:border-primaryColor transition-all duration-150 bg-gray-50 focus:bg-white";

const Register = () => {
  const { setLoginModal, googleSignIn, createUser, setLoading } = useContext(DataContext);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptTermsNCondition, setAcceptTermsNCondition] = useState(false);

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

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!acceptTermsNCondition) {
      Swal.fire({
        target: document.getElementById('registerDIV'),  // Targeting the modal
        position: "center",
        icon: "error",
        title: "You must accept our terms and conditions.",
        showConfirmButton: false,
        timer: 1500,
        customClass: {
          popup: 'z-[9999]'  // High z-index to ensure it's above the modal
        }
      });
      return;
    }

    try {
      // Wait for the user to be created
      const credential = await createUser(`${firstName} ${lastName}`, email, password);
      Swal.fire({
        position: "top-right",
        icon: "success",
        title: `User registered as: ${credential.user.displayName}`,
        showConfirmButton: false,
        timer: 3000
      });
    } catch (err) {
      alert(err.message);
    } finally {
      e.target.reset();
      setLoading(false);
      document.getElementById('login_modal').close();
      setLoginModal(true);
    }
  };

  return (
    <div id="registerDIV" className="w-[490px] p-8 mx-auto bg-green-50 ">
      <div className="bg-bgPrimary w-[490px] -ml-8 -mt-8 mb-5">
        <img src="images/logo.png" className="mx-auto py-2" />
      </div>
      <h2 className="text-xl text-center font-bold mb-4">Great to see you here!</h2>
      <button className={btnStyle} onClick={handleGoogleSignIn}>
        <FcGoogle className="text-xl" />
        <p className="text-sm font-semibold">Continue with Google</p>
      </button>
      <button className={btnStyle}>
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
      <form onSubmit={handleRegister}>
        <div id='nameInput' className="flex gap-6 mb-6">
          <label className="form-control w-full max-w-xs">
            <div className="label">
              <span className="label-text leading-none font-semibold">First Name</span>
            </div>
            <input
              type="text"
              placeholder="..."
              required
              className={inputStyle}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
          <label className="form-control w-full max-w-xs">
            <div className="label">
              <span className="label-text leading-none font-semibold">Last Name</span>
            </div>
            <input
              type="text"
              placeholder="..."
              className={inputStyle}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>
        </div>
        <label className="form-control w-full  mb-6">
          <div className="label">
            <span className="label-text leading-none font-semibold">Email</span>
          </div>
          <input
            type="email"
            placeholder="..."
            required
            className={inputStyle}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="form-control w-full mb-1">
          <div className="label">
            <span className="label-text leading-none font-semibold">Password</span>
          </div>
          <input
            type="password"
            placeholder="..."
            required
            className={inputStyle}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <p className="text-sm text-gray-600">Use 8 or more characters with a mix of letters, numbers and symbols. Must not contain your name or username.</p>
        <div className="flex gap-2 items-center mt-5">
          <input
            type="checkbox"
            checked={acceptTermsNCondition} // Properly bind the checked value to the state
            className="checkbox checkbox-sm rounded-md border-primaryColor"
            onChange={(e) => setAcceptTermsNCondition(e.target.checked)} // Correctly handle the change event
          />
          <p>
            Accept our <span className="underline hover:text-blue-700 cursor-pointer transition-all duration-300">terms & condition.</span>
          </p>
        </div>
        <button
          type="submit"
          className={"btn text-white font-bold bg-primaryColor h-8 my-5 rounded p-2 text-base font-yantramanav w-full hover:bg-[#2e4900]"}>
          Create account
        </button>
      </form>
      <p className="text-[#7c7c7d] font-normal text-center text-base">Already have a PLACEit account?&nbsp;&nbsp;
        <span
          className="underline text-primaryColor cursor-pointer "
          onClick={() => setLoginModal(true)}
        >Sign In here</span>
      </p>
    </div>
  );
};

export default Register;
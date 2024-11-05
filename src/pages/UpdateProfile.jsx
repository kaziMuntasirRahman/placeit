import { useContext, useState } from "react";
import { DataContext } from "../providers/DataProvider";

const inputStyle = "input h-8 rounded p-2 text-base input-bordered placeholder:text-base placeholder:font-normal font-yantramanav w-full outline-none focus:outline-none focus:border-primaryColor transition-all duration-150 bg-gray-50 focus:bg-white";

const UpdateProfile = () => {
  const { user, updateUser, setLoading, updateEmailAddress, updateUserPassword } = useContext(DataContext);

  const [name, setName] = useState("");
  const [imgURL, setImgURL] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!name && !imgURL && !email && !password) {
      alert("You must serve at least one attribute to update profile.");
      return;
    }

    try {
      if (name || imgURL) {
        await updateUser(name, imgURL);
      }
      if (email) {
        await updateEmailAddress(email);
      }
      if (password) {
        await updateUserPassword(password);
      }
      Swal.fire({
        position: "top-right",
        icon: "success",
        title: "Profile Updated!",
        showConfirmButton: false,
        timer: 2000
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      document.getElementById('user_info_update_modal').close();
      e.target.reset();
    }

  }

  return (
    <div className="w-[490px] p-8 mx-auto bg-green-50">
      <div className="bg-bgPrimary w-[490px] -ml-8 -mt-8 mb-5">
        <img src="images/logo.png" className="mx-auto py-2" />
      </div>
      <h2 className="text-xl text-center font-bold mb-4">
        Update your account info.
      </h2>
      <form onSubmit={handleUpdateProfile}>
        {/* update name */}
        <label className="form-control w-full mb-6">
          <div className="label">
            <span className="label-text leading-none font-semibold">Name</span>
          </div>
          <input
            type="text"
            placeholder="..."
            onChange={e => setName(e.target.value)}
            // value={user && user.displayName}
            className={inputStyle} />
        </label>
        {/* update email */}
        {/* <label className="form-control w-full mb-6">
          <div className="label">
            <span className="label-text leading-none font-semibold">Email</span>
          </div>
          <input
            type="email"
            placeholder="..."
            onChange={e => setEmail(e.target.value)}
            // value={user && user.displayName}
            className={inputStyle} />
        </label> */}
        {/* update image url */}
        <label className="form-control w-full mb-6">
          <div className="label">
            <span className="label-text leading-none font-semibold">Image URL</span>
          </div>
          <input
            type="text"
            placeholder="..."
            onChange={e => setImgURL(e.target.value)}
            className={inputStyle}
          />
        </label>
        {/* update password */}
        {/* <label className="form-control w-full mb-1">
          <div className="label">
            <span className="label-text leading-none font-semibold">Password</span>
          </div>
          <input
            type="password"
            placeholder="..."
            onChange={e => setPassword(e.target.value)}
            className={inputStyle}
          />
        </label> */}
        <button
          type="submit"
          className="btn text-white font-bold bg-primaryColor h-8 my-5 rounded p-2 text-base font-yantramanav w-full hover:bg-[#2e4900]">
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateProfile;
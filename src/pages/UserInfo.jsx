import { useContext } from "react";
import { DataContext } from "../providers/DataProvider";

const UserInfo = () => {
  const { user } = useContext(DataContext);

  return (
    <div className="w-[490px] p-8 mx-auto bg-green-50">
      <div className="bg-bgPrimary w-[490px] -ml-8 -mt-8 mb-5">
        <img src="images/logo.png" className="mx-auto py-2" />
      </div>
      <h2 className="text-xl text-center font-bold mb-4 text-primaryColor">
        Welcome !!!
      </h2>
      {user &&
        <>
          <div className="flex items-center  gap-4 my-4 mb-14">
            <img
              src={user.photoURL}
              className="w-36 h-52 rounded-lg shadow-2xl object-cover" />
            <h2 className="font-bold text-5xl">{user.displayName}</h2>
          </div>
          <div className="flex flex-col gap-2 text-base">
            <h2 className="flex items-center gap-2">email: <span className="font-bold">{user.email}</span>
              <div className={`badge ${user.emailVerified ? "badge-success" : "badge-error"} gap-2 text-white`}>
                {user.emailVerified ? "verified" : "not verified"}
              </div>
            </h2>
            <h2>
              Created at: {user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleString() : "Not available"}
            </h2>
            <h2>
              Last Login at: {user.metadata?.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleString() : "Not available"}
            </h2>
          </div>
        </>

      }
    </div>
  );
};

export default UserInfo;
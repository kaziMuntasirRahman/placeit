import { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateEmail, updatePassword, updateProfile } from "firebase/auth";
import auth from "../../public/firebase/firebase.console";

export const DataContext = createContext(null);

const DataProvider = ({ children }) => {
  const [loginModal, setLoginModal] = useState(true);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // manages states
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      //<<extension
      if (currentUser) {
        console.log("User is present as: " + currentUser.displayName);
        console.log(currentUser);
      } else {
        console.log("User is absent.");
      }
      //extension>>
      setLoading(false);
    })
    return (() => unSubscribe());
  }, [])

  // google sign in 
  const googleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const credential = await signInWithPopup(auth, provider)
      return credential;
    } catch (error) {
      console.log(error);
    }
  }
  //github sign in
  const githubSignIn = () => {
    setLoading(true);
    const provider = new GithubAuthProvider();
    return signInWithPopup(auth, provider);
  }

  //Create User
  const createUser = async (name, email, password) => {
    setLoading(true);
    try {
      const Credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSLU5_eUUGBfxfxRd4IquPiEwLbt4E_6RYMw&s'
      })
      setUser({ ...Credential.user, displayName: name, photoURL: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSLU5_eUUGBfxfxRd4IquPiEwLbt4E_6RYMw&s' }); // Update user state
      return Credential;
    }
    catch (err) {
      console.log(err.message);
    }
  }

  // sign in user
  const loginUser = async (email, password) => {
    setLoading(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      return credential;
    } catch (error) {
      console.log(error);
    }
  }

  //update name, photoURL
  const updateUser = async (name, imgURL) => {
    setLoading(true);
    try {
      await updateProfile(auth.currentUser, {
        displayName: name || user.displayName,
        photoURL: imgURL || user.photoURL
      })
    } catch (err) {
      console.log(err);
    }
  }

  //update email
  const updateEmailAddress = async (email) => {
    try {
      await updateEmail(auth.currentUser, email)
    } catch (error) {
      console.log(error);
    }
  }

  //update password
  const updateUserPassword = async (newPassword) => {
    setLoading(true);
    try {
      await updatePassword(auth.currentUser, newPassword)
    } catch (error) {
      alert(error);
    }
  }

  //logout
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  }


  const info = {
    user,
    loading,
    setLoading,
    loginModal,
    setLoginModal,
    googleSignIn,
    githubSignIn,
    createUser,
    loginUser,
    updateUser,
    updateEmailAddress,
    updateUserPassword,
    logOut
  }

  return (
    <DataContext.Provider value={info}>
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
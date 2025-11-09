// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyABscxI3MFnX_kgLLiFK3grhuuXej4man4",
  authDomain: "mas-project-75f09.firebaseapp.com",
  projectId: "mas-project-75f09",
  storageBucket: "mas-project-75f09.firebasestorage.app",
  messagingSenderId: "713965076067",
  appId: "1:713965076067:web:564a3ae1dc86f6524d4256",
  measurementId: "G-STJJE3ESZV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
let canSeeInformation = false;

const defaultNav = document.querySelector("nav");
const newNav = document.querySelector(".new-nav");

function showLoggedInNav() {
  defaultNav.classList.remove("show-nav");
  newNav.classList.add("show-nav");
}

function showLoggedOutNav() {
  newNav.classList.remove("show-nav");
  defaultNav.classList.add("show-nav");
}

onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("user signed in", user.email, user.displayName);
    canSeeInformation = true;
  } else {
    console.log("no user");
    canSeeInformation = false;
  }
});

document.getElementById("login-btn").onclick = () => {
  let email = document.getElementById("username-login").value;
  let password = document.getElementById("password-login").value;

  signInWithEmailAndPassword(auth, email, password).then(() => {
    console.log("signed in");
    showLoggedInNav();
  }) .catch ((error) => {
    console.log("error", error);
  });
};

document.getElementById("sign-up-btn").onclick = () => {
  let email = document.getElementById("username-sign-up").value;
  let password = document.getElementById("password-sign-up").value;
  let fname = document.getElementById("fname").value;
  let lname = document.getElementById("lname").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // User signed up successfully
      const user = userCredential.user;

      // 2. Update the user's profile with the display name
      updateProfile(user, {
        displayName: `${fname} ${lname}`,
      })
        .then(() => {
          // Profile updated!
          console.log("User display name updated successfully!");
          
        })
        .catch((error) => {
          // An error occurred while updating the profile
          console.error("Error updating profile: ", error);
        });
    })
    .catch((error) => {
      console.error("Error signing up:", error);
    });
};

// document.getElementById("google-signin").onclick = () => {
//   const provider = new GoogleAuthProvider();

//   signInWithPopup(auth, provider).then((result) => {
//     console.log("signin sucsessful", result.user.email);
//   }).catch((error) => {
//     console.log(error);
//   });
// };

document.getElementById("sign-out").onclick = () => {
  signOut(auth).then(() => {
    console.log("user signed out");
    showLoggedOutNav()
  })
  .catch((error) => {
    console.log("error", error);
  });
};
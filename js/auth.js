import { auth, provider } from "./firebase.js";
import { signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const googleButton = document.getElementById("googleLogin");

if (googleButton){
    googleButton.addEventListener("click", () => {

        console.log("Button pressed!")
        signInWithPopup(auth, provider)
        .then((result) => {
            // This gives you a Google Access Token. You can use it to access the Google API.
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;
            // The signed-in user info.
            const user = result.user;
            // IdP data available using getAdditionalUserInfo(result)
            // ...
        }).catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
            // The email of the user's account used.
            const email = error.customData.email;
            // The AuthCredential type that was used.
            const credential = GoogleAuthProvider.credentialFromError(error);
            // ...
    });
});
}

auth.onAuthStateChanged(user => {
    if(user){
        // When user logs in
        const userName = user.displayName;

        if (!window.location.pathname.includes("host.html")) {
            window.location.href = "host.html";
        }
        
        document.getElementById("codeDisplay").textContent = "000000";
        document.getElementById("nameDisplay").textContent = userName;

    } else {
        // When user logs out
        console.log('user logged out');
    }
})

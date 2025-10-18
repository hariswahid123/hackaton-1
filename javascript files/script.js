
let email = document.getElementById("email");
let password = document.getElementById("password");
let message = document.getElementById("message");
let auth = firebase.auth();

function signUp() {
    auth.createUserWithEmailAndPassword(email.value, password.value)
        .then((userCredential) => {
            // Signed in 
            var user = userCredential.user;
            message.innerHTML = " user created sucessfully "
            message.style.color = "green";
            email.value = "";
            password.value = "";
            redirectToHomePage();

        })
        .catch((error) => {
            var errorCode = error.code;
            var errorMessage = error.message;
            message.innerHTML = "Error: " + errorMessage;
            message.style.color = "red";
        });
}

function signIn() {
    auth.signInWithEmailAndPassword(email.value, password.value)
        .then((userCredential) => {
            // Signed in
            var user = userCredential.user;
            message.innerHTML = " signed in sucessfully "
            message.style.color = "green";
            email.value = "";
            password.value = "";    
            redirectToHomePage();
        })
        .catch((error) => {
            var errorCode = error.code;
            var errorMessage = error.message;
            message.innerHTML = "Error: " + errorMessage;
            message.style.color = "red";
        });
}

function redirectToHomePage() {
    window.location.href = "home.html";
}

function redirectToSignInPage() {
    window.location.href = "sign in.html";
}

function signOut() {
firebase.auth().signOut().then(() => {

    redirectToSignInPage();
  
}).catch((error) => {
  
});
}


// fire store 

const db = firebase.firestore();
let input = document.getElementById("text"); 
let chatChild = document.querySelector(".chat-child")

function sendPlan(){

    let p = document.createElement("p")
    p.textContent = input.value;
    const chatChild = document.getElementById("chat-child");
  const msg = input.value.trim();

  if (msg === "") return;

  // ✅ Create message bubble
  const bubble = document.createElement("div");
  bubble.classList.add("chat-message");
  bubble.textContent = msg;

  // ✅ Add to chat box
  chatChild.appendChild(bubble);

  // ✅ Scroll to bottom
  chatChild.scrollTop = chatChild.scrollHeight;

  // ✅ Clear input
  input.value = "";

db.collection("chats").add({
    text : input.value,
    uid : auth.currentUser.uid
})
.then((docRef) => {
    console.log("Document written with ID: ", docRef.id);
    input.value = "";

})
.catch((error) => {
    console.error("Error adding document: ", error);
});
}



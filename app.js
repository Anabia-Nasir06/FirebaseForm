// 🔥 Firebase Configuration (replace with your own)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Reference to database
const database = firebase.database();

// Form submission
document.getElementById("userForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (name === "" || email === "" || password === "") {
    showMessage("All fields are required!", "red");
    return;
  }

  const userData = {
    name: name,
    email: email,
    password: password
  };

  database.ref("users").push(userData)
    .then(() => {
      showMessage("Data submitted successfully!", "green");
      document.getElementById("userForm").reset();
    })
    .catch((error) => {
      showMessage("Error: " + error.message, "red");
    });
});

function showMessage(text, color) {
  const msg = document.getElementById("message");
  msg.innerText = text;
  msg.style.color = color;
}

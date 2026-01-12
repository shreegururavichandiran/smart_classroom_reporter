import { auth, db } from "./firebase.js";
import {
  addDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { signOut } from
"https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

let userLocation = null;

// 📍 Google Maps – real location capture
navigator.geolocation.getCurrentPosition(
  (pos) => {
    userLocation = {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude
    };
    document.getElementById("loc").innerText =
      `${userLocation.lat}, ${userLocation.lng}`;
  },
  () => {
    document.getElementById("loc").innerText = "Location not available";
  }
);

// 🚀 Submit Issue
window.submitIssue = async function () {
  const classroom = document.getElementById("classroom").value;
  const issueType = document.getElementById("issueType").value;
  const description = document.getElementById("description").value;

  if (!classroom || !issueType || !description) {
    document.getElementById("msg").innerText =
      "Please fill all fields before submitting.";
    return;
  }

  await addDoc(collection(db, "issues"), {
    classroom: classroom,
    issueType: issueType,
    description: description,
    location: userLocation,
    status: "Pending",
    userEmail: auth.currentUser.email,
    createdAt: serverTimestamp()
  });

  document.getElementById("msg").innerText =
    "Issue reported successfully!";

  // Clear form
  document.getElementById("description").value = "";

  loadMyIssues();
};

// 📋 Load issues reported by the logged-in user
async function loadMyIssues() {
  const list = document.getElementById("myIssues");
  list.innerHTML = "";

  const q = query(
    collection(db, "issues"),
    where("userEmail", "==", auth.currentUser.email)
  );

  const snapshot = await getDocs(q);
  snapshot.forEach((doc) => {
    const issue = doc.data();
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${issue.classroom}</b> |
      ${issue.issueType} |
      <span>Status: ${issue.status}</span>
    `;
    list.appendChild(li);
  });
}

// 🔐 Auth state check
auth.onAuthStateChanged((user) => {
  if (user) loadMyIssues();
});

// 🚪 Logout
window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};

import { auth, db } from "./firebase.js";
import {
  collection,
  getDocs,
  updateDoc,
  doc
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { signOut } from
"https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

auth.onAuthStateChanged(async user => {
  if (!user || user.email !== "admin@college.com") {
    window.location.href = "index.html";
    return;
  }
  loadIssues();
});

async function loadIssues() {
  issueList.innerHTML = "";

  const snapshot = await getDocs(collection(db, "issues"));
  snapshot.forEach(d => {
    const i = d.data();
    const mapLink = i.location
      ? `https://www.google.com/maps?q=${i.location.lat},${i.location.lng}`
      : "#";

    issueList.innerHTML += `
      <li>
        ${i.classroom} |
        ${i.aiCategory || "AI Processing..."} |
        ${i.priority || "Pending"} |
        <a href="${mapLink}" target="_blank">Map</a>
        <select onchange="updateStatus('${d.id}', this.value)">
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </li>
    `;
  });
}

window.updateStatus = async function (id, status) {
  await updateDoc(doc(db, "issues", id), { status });
};

window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};

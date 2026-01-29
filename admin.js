// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBFFSkOREqgm9z1iux9ZPyFe0kCmJ53GJk",
    authDomain: "perez-christain-database-69f5b.firebaseapp.com",
    projectId: "perez-christain-database-69f5b",
    storageBucket: "perez-christain-database-69f5b.firebasestorage.app",
    messagingSenderId: "796893116861",
    appId: "1:796893116861:web:fd00408826bc4e3350fad4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore();


// Form submit handler
document.getElementById("sermonForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const url = document.getElementById("url").value;
    const minister = document.getElementById("minister").value;
    const topic = document.getElementById("topic").value;

    try {
        await addDoc(collection(db, "sermons"), {
            url,
            minister,
            topic,
            createdAt: new Date()
        });

        alert("Sermon saved successfully!");
        e.target.reset();
    } catch (error) {
        console.error("Error adding document: ", error);
    }
}); 
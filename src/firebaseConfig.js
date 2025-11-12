// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCA0YyYCMHEb8GHSK_wVqMxmg3NoJ2GNmI",
  authDomain: "proyecto32-abf6c.firebaseapp.com",
  projectId: "proyecto32-abf6c",
  storageBucket: "proyecto32-abf6c.appspot.com",
  messagingSenderId: "713242767373",
  appId: "1:713242767373:web:ed8d743f4bfe61f31d2544",
  measurementId: "G-C7S3N4K4M7",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };

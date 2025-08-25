
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA-IjdAH6WupsfWg68bLV95x2R-rgAey3g",  // <--- your key
  authDomain: "propertylistingplatform.firebaseapp.com",
  projectId: "propertylistingplatform",
  storageBucket: "propertylistingplatform.firebasestorage.com",
  messagingSenderId: "40331681527",
  appId: "1:40331681527:web:9623c5c56fe4b4b6673df2",
  measurementId: "G-2JJTEGJC2S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
});

export { app, auth, db };

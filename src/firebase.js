
import { initializeApp } from "firebase/app";
import { 
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,signOut } from "firebase/auth";
import { 
    addDoc,
    collection,
    getFirestore } from "firebase/firestore";




const firebaseConfig = {
  apiKey: "AIzaSyAQUovPFburQhacgpfMwW3gNj9DdxckjGo",
  authDomain: "netflix-clone-faa1e.firebaseapp.com",
  projectId: "netflix-clone-faa1e",
  storageBucket: "netflix-clone-faa1e.firebasestorage.app",
  messagingSenderId: "182392753101",
  appId: "1:182392753101:web:21e5784287fb9c7cccd284",
  measurementId: "G-6S2BQ2ZFGS"
};



const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db= getFirestore(app);

const signup=async(name,email,password)=>{
    try{
        const res = await createUserWithEmailAndPassword(auth,email,password)
        const user = res.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email
        });
    }
    catch(error){
        console.error(error);
        toast.error(error.message);
    }
}

const login= async(email,password)=>{
    try{
        signInWithEmailAndPassword(auth,email,password)

    } catch(error){
        console.error(error);
        alert(error.message);
    }
}
const logout=()=>{
    signOut(auth);
}
export {app,auth,db,signup,login,logout};

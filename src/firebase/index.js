import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyDTxZLbb7uz9DLnz4JRPs3-TF2nu43x-uk',
  authDomain: 'project-a2f39e07-961a-4c6c-82d.firebaseapp.com',
  projectId: 'project-a2f39e07-961a-4c6c-82d',
  storageBucket: 'project-a2f39e07-961a-4c6c-82d.firebasestorage.app',
  messagingSenderId: '739163570877',
  appId: '1:739163570877:web:19b2b30977760f2f8fedd4',
  measurementId: 'G-NSLFJDBB8S',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let db = getFirestore(app);
let auth = getAuth(app);
let storage = getStorage(app);

export { db, auth, storage };

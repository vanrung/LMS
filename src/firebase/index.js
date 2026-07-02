import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAgfMwM6b9DTU4byi1-NWpcNNSOLm7KpRk',
  authDomain: 'lmss-dac4a.firebaseapp.com',
  projectId: 'lmss-dac4a',
  storageBucket: 'lmss-dac4a.firebasestorage.app',
  messagingSenderId: '797859609012',
  appId: '1:797859609012:web:5df4585cfe75c61c759ae1',
  measurementId: 'G-MZJZLTFM6W',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let db = getFirestore(app);
let auth = getAuth(app);
let storage = getStorage(app);

export { db, auth, storage };

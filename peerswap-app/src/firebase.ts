// src/firebase.ts
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'


const firebaseConfig = {
  apiKey: 'AIzaSyDdjqCQq-5Opk1jIhJG2kIxzGmwi4IcTb4',
  authDomain: 'peerswap-mobile.firebaseapp.com',
  projectId: 'peerswap-mobile',
  storageBucket: 'peerswap-mobile.firebasestorage.app',
  messagingSenderId: '624262153102',
  appId: '1:624262153102:web:259b692eb23785f6eedadf',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

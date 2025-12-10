


import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([]),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth())
  ]
};



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkdRSeYP92KK5dIPTsDpycQCs7faKjQe4",
  authDomain: "tpformation-92765.firebaseapp.com",
  projectId: "tpformation-92765",
  storageBucket: "tpformation-92765.firebasestorage.app",
  messagingSenderId: "794327889858",
  appId: "1:794327889858:web:ea66fe6cd92aef82c9485b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
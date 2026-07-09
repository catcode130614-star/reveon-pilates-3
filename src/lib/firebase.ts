import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const dbId = firebaseConfig.firestoreDatabaseId || '(default)';

// Initialize Firestore without persistent cache to avoid IndexedDB lock hangs inside iframe environments
const db = getFirestore(app, dbId);

export { app, db };

import { collection, addDoc, getDocs, query, orderBy, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export interface Inquiry {
  id?: string;
  userName: string;
  phone: string;
  selectedProgram: string;
  selectedInstructor: string;
  prefDate: string;
  prefTime: string;
  experienceLevel: string;
  goal: string;
  userMessage: string;
  createdAt: any; // serverTimestamp
  status: 'pending' | 'completed' | 'canceled';
}

export async function createInquiry(inquiry: Omit<Inquiry, 'createdAt' | 'status'>): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'inquiries'), {
      ...inquiry,
      createdAt: serverTimestamp(),
      status: 'pending'
    });
    return docRef.id;
  } catch (err) {
    console.error("Error creating inquiry: ", err);
    throw err;
  }
}

export async function getInquiries(): Promise<Inquiry[]> {
  try {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const result: Inquiry[] = [];
    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      result.push({
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt ? data.createdAt.toMillis() : Date.now()
      } as Inquiry);
    });
    return result;
  } catch (err) {
    console.error("Error fetching inquiries: ", err);
    throw err;
  }
}

export async function updateInquiryStatus(id: string, status: 'pending' | 'completed' | 'canceled'): Promise<void> {
  try {
    const docRef = doc(db, 'inquiries', id);
    await updateDoc(docRef, { status });
  } catch (err) {
    console.error("Error updating inquiry status: ", err);
    throw err;
  }
}

export async function deleteInquiry(id: string): Promise<void> {
  try {
    const docRef = doc(db, 'inquiries', id);
    await deleteDoc(docRef);
  } catch (err) {
    console.error("Error deleting inquiry: ", err);
    throw err;
  }
}

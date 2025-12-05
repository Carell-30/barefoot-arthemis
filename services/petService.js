import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

// Add a pet
export const addPet = async (pet) => {
  await addDoc(collection(db, "pets"), pet);
};

// Get all pets
export const getPets = async () => {
  const snapshot = await getDocs(collection(db, "pets"));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Update a pet
export const updatePet = async (id, pet) => {
  const petRef = doc(db, "pets", id);
  await updateDoc(petRef, pet);
};

// Delete a pet
export const deletePet = async (id) => {
  const petRef = doc(db, "pets", id);
  await deleteDoc(petRef);
};

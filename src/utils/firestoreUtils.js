
import { db } from "../firebase/firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
} from "firebase/firestore";


export const saveModelData = async (modelId, data) => {
  try {
    const q = query(collection(db, "models"), where("id", "==", modelId));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      
      await updateDoc(snapshot.docs[0].ref, data);
    } else {
      
      await addDoc(collection(db, "models"), { id: modelId, ...data });
    }
  } catch (err) {
    console.error("Error saving model data:", err);
  }
};


export const loadModelData = async (modelId) => {
  try {
    const q = query(collection(db, "models"), where("id", "==", modelId));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      const data = snapshot.docs[0].data();
      return {
        position: {
          x: data.posX ?? 0,
          y: data.posY ?? 0,
          z: data.posZ ?? 0,
        },
        rotation: {
          x: data.rotX ?? 0,
          y: data.rotY ?? 0,
          z: data.rotZ ?? 0,
        },
      };
    } else {
      
      return {
        position: { x: 5, y: 0, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
      };
    }
  } catch (err) {
    console.error("Error loading model data:", err);
    return {
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    };
  }
};

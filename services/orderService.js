import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc, where } from "firebase/firestore";
import { db } from "../firebase";

// Create an order
export const createOrder = async (order) => {
  const orderRef = await addDoc(collection(db, "orders"), {
    ...order,
    createdAt: new Date().toISOString(),
    status: "pending"
  });
  return orderRef.id;
};

// Get all orders
export const getAllOrders = async () => {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get orders by user
export const getOrdersByUser = async (userId) => {
  const q = query(
    collection(db, "orders"), 
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, { 
    status,
    updatedAt: new Date().toISOString()
  });
};

// Update entire order
export const updateOrder = async (orderId, orderData) => {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, {
    ...orderData,
    updatedAt: new Date().toISOString()
  });
};

// Delete/Cancel an order
export const deleteOrder = async (orderId) => {
  const orderRef = doc(db, "orders", orderId);
  await deleteDoc(orderRef);
};

// Cancel order (soft delete - just update status)
export const cancelOrder = async (orderId) => {
  await updateOrderStatus(orderId, "cancelled");
};

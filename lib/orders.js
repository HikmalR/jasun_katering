import { ref, push, set, get, update, query, orderByChild, equalTo } from "firebase/database";
import { database } from "./firebase";

export async function createOrder(orderData) {
  try {
    const {
      userId,
      items,
      delivery,
      payment,
    } = orderData;

    const userRef = ref(database, `users/${userId}`);
    const userSnapshot = await get(userRef);
    let userName = "Unknown User";
    let userEmail = "";
    
    if (userSnapshot.exists()) {
      const userData = userSnapshot.val();
      userName = userData.displayName || userData.email?.split('@')[0] || "Unknown User";
      userEmail = userData.email || "";
    }

    const ordersRef = ref(database, 'orders');
    const newOrderRef = push(ordersRef);
    const orderId = newOrderRef.key;

    const orderNumber = generateOrderNumber();
    const timestamp = new Date().toISOString();

    const order = {
      orderId,
      orderNumber,
      userId,
      userName,
      userEmail,
      status: "pending_dp",
      createdAt: timestamp,
      updatedAt: timestamp,
      items,
      delivery,
      payment: {
        ...payment,
        dpPayment: {
          status: "pending",
          method: null,
          proofUrl: null,
          paidAt: null,
          verifiedAt: null,
          verifiedBy: null,
        },
        fullPayment: {
          status: "pending",
          proofUrl: null,
          paidAt: null,
          verifiedAt: null,
          verifiedBy: null,
        },
      },
    };

    await set(newOrderRef, order);

    const userOrderRef = ref(database, `users/${userId}/orders/${orderId}`);
    await set(userOrderRef, true);

    return { success: true, orderId, orderNumber };
  } catch (error) {
    console.error("Error creating order:", error);
    return { success: false, error: error.message };
  }
}

export async function updateOrderStatus(orderId, status) {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    const updates = {
      status,
      updatedAt: new Date().toISOString(),
    };
    await update(orderRef, updates);
    return { success: true };
  } catch (error) {
    console.error("Error updating order status:", error);
    return { success: false, error: error.message };
  }
}

export async function uploadPaymentProof(orderId, proofUrl, paymentType = "dp") {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    const timestamp = new Date().toISOString();

    const updates = {
      updatedAt: timestamp,
    };

    if (paymentType === "dp") {
      updates["payment/dpPayment/status"] = "uploaded";
      updates["payment/dpPayment/proofUrl"] = proofUrl;
      updates["payment/dpPayment/paidAt"] = timestamp;
    } else if (paymentType === "full") {
      updates["payment/fullPayment/status"] = "uploaded";
      updates["payment/fullPayment/proofUrl"] = proofUrl;
      updates["payment/fullPayment/paidAt"] = timestamp;
    }

    await update(orderRef, updates);
    return { success: true };
  } catch (error) {
    console.error("Error uploading payment proof:", error);
    return { success: false, error: error.message };
  }
}

export async function submitPaymentProof(orderId, paymentType, proofUrl, method = null) {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    const timestamp = new Date().toISOString();
    const updates = {
      updatedAt: timestamp,
    };

    if (paymentType === "dp") {
      updates["payment/dpPayment/status"] = "uploaded";
      updates["payment/dpPayment/proofUrl"] = proofUrl;
      updates["payment/dpPayment/paidAt"] = timestamp;
      updates["payment/dpPayment/rejectionReason"] = null;
      updates["payment/dpPayment/rejectedAt"] = null;
      if (method !== null) {
        updates["payment/dpPayment/method"] = method;
      }
      updates.status = "awaiting_dp_verification";
    } else if (paymentType === "full") {
      updates["payment/fullPayment/status"] = "uploaded";
      updates["payment/fullPayment/proofUrl"] = proofUrl;
      updates["payment/fullPayment/paidAt"] = timestamp;
      updates["payment/fullPayment/rejectionReason"] = null;
      updates["payment/fullPayment/rejectedAt"] = null;
      updates.status = "awaiting_full_verification";
    } else {
      return { success: false, error: "Invalid payment type" };
    }

    await update(orderRef, updates);
    return { success: true };
  } catch (error) {
    console.error("Error submitting payment proof:", error);
    return { success: false, error: error.message };
  }
}

export async function updatePaymentMethod(orderId, method) {
  try {
    const orderRef = ref(database, `orders/${orderId}/payment/dpPayment`);
    await update(orderRef, {
      method,
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating payment method:", error);
    return { success: false, error: error.message };
  }
}

export async function getOrderById(orderId) {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    const snapshot = await get(orderRef);
    
    if (snapshot.exists()) {
      return { success: true, order: snapshot.val() };
    } else {
      return { success: false, error: "Order not found" };
    }
  } catch (error) {
    console.error("Error getting order:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteOrder(orderId, userId) {
  try {
    const orderRef = ref(database, `orders/${orderId}`);
    const userOrderRef = ref(database, `users/${userId}/orders/${orderId}`);

    await set(orderRef, null);
    await set(userOrderRef, null);

    return { success: true };
  } catch (error) {
    console.error("Error deleting order:", error);
    return { success: false, error: error.message };
  }
}

export async function getUserOrders(userId) {
  try {
    const ordersRef = ref(database, 'orders');
    const userOrdersQuery = query(ordersRef, orderByChild('userId'), equalTo(userId));
    const snapshot = await get(userOrdersQuery);
    
    if (snapshot.exists()) {
      const orders = [];
      snapshot.forEach((childSnapshot) => {
        orders.push({
          id: childSnapshot.key,
          ...childSnapshot.val()
        });
      });
      
      orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return { success: true, orders };
    } else {
      return { success: true, orders: [] };
    }
  } catch (error) {
    console.error("Error getting user orders:", error);
    return { success: false, error: error.message };
  }
}

function generateOrderNumber() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `JK${year}${month}${day}${random}`;
}

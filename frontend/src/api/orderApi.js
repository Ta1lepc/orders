import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/orders';

export async function getOrders() {
  const response = await axios.get(API_BASE_URL);
  return response.data;
}

export async function getOrderById(id) {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
}

export async function createOrder(orderData) {
  const response = await axios.post(API_BASE_URL, orderData);
  return response.data;
}

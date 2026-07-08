import React, { useEffect, useState } from 'react';
import { getOrders } from '../api/orderApi';

function OrderList({ refreshKey, onSelectOrder }) {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isCancelled = false;

    async function loadOrders() {
      setIsLoading(true);
      setErrorMessage('');
      try {
        const data = await getOrders();
        if (!isCancelled) {
          setOrders(data);
        }
      } catch (error) {
        console.error('Ошибка при загрузке списка заказов:', error);
        if (!isCancelled) {
          setErrorMessage('Не удалось загрузить список заказов. Проверьте, что backend запущен.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadOrders();

    return () => {
      isCancelled = true;
    };
  }, [refreshKey]);

  if (isLoading) {
    return <div className="card">Загрузка списка заказов...</div>;
  }

  if (errorMessage) {
    return <div className="card error-message">{errorMessage}</div>;
  }

  return (
    <div className="card">
      <h2>Список заказов</h2>

      {orders.length === 0 ? (
        <p>Заказов пока нет. Создайте первый заказ.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Номер заказа</th>
              <th>Город отправителя</th>
              <th>Город получателя</th>
              <th>Вес, кг</th>
              <th>Дата забора груза</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                onClick={() => onSelectOrder(order.id)}
                className="order-row"
              >
                <td>{order.orderNumber}</td>
                <td>{order.senderCity}</td>
                <td>{order.receiverCity}</td>
                <td>{order.weight}</td>
                <td>{new Date(order.pickupDate).toLocaleDateString('ru-RU')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default OrderList;

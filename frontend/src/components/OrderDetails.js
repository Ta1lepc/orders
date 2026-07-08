import React, { useEffect, useState } from 'react';
import { getOrderById } from '../api/orderApi';

function OrderDetails({ orderId, onBack }) {
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function loadOrder() {
      setIsLoading(true);
      setErrorMessage('');
      try {
        const data = await getOrderById(orderId);
        setOrder(data);
      } catch (error) {
        console.error('Ошибка при загрузке заказа:', error);
        setErrorMessage('Не удалось загрузить заказ.');
      } finally {
        setIsLoading(false);
      }
    }

    loadOrder();
  }, [orderId]);

  if (isLoading) {
    return <div className="card">Загрузка заказа...</div>;
  }

  if (errorMessage || !order) {
    return (
      <div className="card">
        <p className="error-message">{errorMessage || 'Заказ не найден.'}</p>
        <button onClick={onBack}>Назад к списку</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Просмотр заказа {order.orderNumber}</h2>

      <div className="form-group">
        <label>Номер заказа</label>
        <input type="text" value={order.orderNumber} readOnly />
      </div>

      <div className="form-group">
        <label>Город отправителя</label>
        <input type="text" value={order.senderCity} readOnly />
      </div>

      <div className="form-group">
        <label>Адрес отправителя</label>
        <input type="text" value={order.senderAddress} readOnly />
      </div>

      <div className="form-group">
        <label>Город получателя</label>
        <input type="text" value={order.receiverCity} readOnly />
      </div>

      <div className="form-group">
        <label>Адрес получателя</label>
        <input type="text" value={order.receiverAddress} readOnly />
      </div>

      <div className="form-group">
        <label>Вес груза (кг)</label>
        <input type="text" value={order.weight} readOnly />
      </div>

      <div className="form-group">
        <label>Дата забора груза</label>
        <input
          type="text"
          value={new Date(order.pickupDate).toLocaleDateString('ru-RU')}
          readOnly
        />
      </div>

      <button onClick={onBack}>Назад к списку</button>
    </div>
  );
}

export default OrderDetails;

import React, { useState } from 'react';
import { createOrder } from '../api/orderApi';

const EMPTY_FORM = {
  senderCity: '',
  senderAddress: '',
  receiverCity: '',
  receiverAddress: '',
  weight: '',
  pickupDate: '',
};

function OrderForm({ onOrderCreated }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        weight: Number(formData.weight),
      };

      await createOrder(payload);

      setFormData(EMPTY_FORM);
      onOrderCreated();
    } catch (error) {
      console.error('Ошибка при создании заказа:', error);

      const serverErrors = error?.response?.data?.errors;
      if (serverErrors) {
        const messages = Object.values(serverErrors).flat().join(' ');
        setErrorMessage(messages);
      } else {
        setErrorMessage('Не удалось создать заказ. Проверьте, что backend запущен, и попробуйте ещё раз.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h2>Создание нового заказа</h2>

      {errorMessage && <div className="error-message">{errorMessage}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="senderCity">Город отправителя</label>
          <input
            id="senderCity"
            name="senderCity"
            type="text"
            value={formData.senderCity}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="senderAddress">Адрес отправителя</label>
          <input
            id="senderAddress"
            name="senderAddress"
            type="text"
            value={formData.senderAddress}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="receiverCity">Город получателя</label>
          <input
            id="receiverCity"
            name="receiverCity"
            type="text"
            value={formData.receiverCity}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="receiverAddress">Адрес получателя</label>
          <input
            id="receiverAddress"
            name="receiverAddress"
            type="text"
            value={formData.receiverAddress}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="weight">Вес груза (кг)</label>
          <input
            id="weight"
            name="weight"
            type="number"
            step="0.01"
            min="0.01"
            value={formData.weight}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="pickupDate">Дата забора груза</label>
          <input
            id="pickupDate"
            name="pickupDate"
            type="date"
            value={formData.pickupDate}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Сохранение...' : 'Создать заказ'}
        </button>
      </form>
    </div>
  );
}

export default OrderForm;

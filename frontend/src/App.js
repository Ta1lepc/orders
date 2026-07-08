import React, { useState } from 'react';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';
import OrderDetails from './components/OrderDetails';

function App() {
  const [view, setView] = useState('list');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleOrderCreated = () => {
    setRefreshKey((prev) => prev + 1);
    setView('list');
  };

  const handleSelectOrder = (orderId) => {
    setSelectedOrderId(orderId);
    setView('details');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Приём заказов на доставку</h1>
        <nav>
          <button
            className={view === 'list' ? 'active' : ''}
            onClick={() => setView('list')}
          >
            Список заказов
          </button>
          <button
            className={view === 'form' ? 'active' : ''}
            onClick={() => setView('form')}
          >
            Новый заказ
          </button>
        </nav>
      </header>

      <main>
        {view === 'list' && (
          <OrderList refreshKey={refreshKey} onSelectOrder={handleSelectOrder} />
        )}

        {view === 'form' && <OrderForm onOrderCreated={handleOrderCreated} />}

        {view === 'details' && (
          <OrderDetails orderId={selectedOrderId} onBack={() => setView('list')} />
        )}
      </main>
    </div>
  );
}

export default App;

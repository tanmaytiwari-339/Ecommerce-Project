import axios from 'axios';
import { useState, useEffect} from 'react';
import { Header } from '../../components/Header.jsx';
import './OrdersPage.css';
import { OrderHeader } from './OrderHeader.jsx';
import { OrderDetailGrid } from './OrderDetailGrid.jsx';

export function Orderspage({ cart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios.get('/api/orders?expand=products')
      .then((response) => {
        setOrders(response.data);
      })
  }, [])
  return (
    <>
      <title>Orders</title>
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders.map((order) => {
            return (
              <div key={order.id} className="order-container">

                <OrderHeader order={order} />
                <OrderDetailGrid order={order}/>
              </div>
            );
          })}
        </div>
      </div>
    </>
  )
}
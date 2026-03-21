import axios from 'axios';
import { useState, useEffect} from 'react';
import { Header } from '../../components/Header.jsx';
import './OrdersPage.css';
import { OrderHeader } from './OrderHeader.jsx';
import { OrderDetailGrid } from './OrderDetailGrid.jsx';

export function Orderspage({ cart , loadCart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const fetchOrdersdata = async ()=>{
      const response = await axios.get('/api/orders?expand=products')
      setOrders(response.data);
    };
    fetchOrdersdata();
    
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
                <OrderDetailGrid order={order} loadCart={loadCart}/>
              </div>
            );
          })}
        </div>
      </div>
    </>
  )
}
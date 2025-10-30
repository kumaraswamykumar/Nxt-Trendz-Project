import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import PaymentPopup from '../PaymentPopup'
import './index.css'

const CartSummary = () => {
  const {cartList} = useContext(CartContext)

  const total = cartList.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  )

  const count = cartList.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <div className="cart-summary">
      <h1 className="order-total-heading">
        Order Total: <span className="total-amount">Rs {total}/-</span>
      </h1>
      <p className="cart-count">{count} Items in cart</p>

      <PaymentPopup
        cartItems={cartList}
        total={total}
        count={count}
        disabled={cartList.length === 0}
      />
    </div>
  )
}

export default CartSummary

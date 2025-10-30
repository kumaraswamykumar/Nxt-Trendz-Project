import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const total = cartList.reduce(
        (acc, each) => acc + each.quantity * each.price,
        0,
      )
      const count = cartList.reduce((acc, each) => acc + each.quantity, 0)

      return (
        <div className="cart-summary">
          <h1 className="order-total-heading">
            Order Total: <span>Rs {total}/-</span>
          </h1>
          <p className="cart-count">{count} items in cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary

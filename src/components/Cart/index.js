import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import CartSummary from '../CartSummary'
import './index.css'

class Cart extends Component {
  renderEmptyCart = () => (
    <div className="empty-cart-container">
      <Header />
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="cart empty"
        className="empty-cart-image"
      />
      <h1 className="empty-cart-title">Your Cart Is Empty</h1>
      <p className="empty-cart-text">
        Looks like you haven’t added anything to your cart yet.
      </p>
      <Link to="/products">
        <button type="button" className="shop-now-btn">
          Shop Now
        </button>
      </Link>
    </div>
  )

  renderCartItems = (cartList, removeAllCartItems) => (
    <div className="cart-container">
      <Header />
      <div className="cart-content-container">
        <div className="cart-header">
          <h1 className="cart-heading">My Cart</h1>
          <button
            type="button"
            className="remove-all-btn"
            onClick={removeAllCartItems}
          >
            Remove All
          </button>
        </div>

        <ul className="cart-items-list">
          {cartList.map(eachItem => (
            <CartItem key={eachItem.id} cartItemDetails={eachItem} />
          ))}
        </ul>

        <CartSummary />
      </div>
    </div>
  )

  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value
          return cartList.length === 0
            ? this.renderEmptyCart()
            : this.renderCartItems(cartList, removeAllCartItems)
        }}
      </CartContext.Consumer>
    )
  }
}

export default Cart

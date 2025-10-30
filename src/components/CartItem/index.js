import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'
import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = ({cartItemDetails}) => {
  const {
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
  } = useContext(CartContext)

  const {id, title, brand, quantity, price, imageUrl} = cartItemDetails

  const onClickPlus = () => {
    incrementCartItemQuantity(id)
  }

  const onClickMinus = () => {
    decrementCartItemQuantity(id)
  }

  const onClickRemove = () => {
    removeCartItem(id)
  }

  return (
    <li className="cart-item">
      <img src={imageUrl} alt={title} className="cart-item-image" />

      <div className="cart-item-details">
        <h1 className="cart-item-title">{title}</h1>
        <p className="cart-item-brand">Brand: {brand}</p>

        <div className="cart-quantity-container">
          <button
            type="button"
            data-testid="minus"
            className="quantity-btn"
            onClick={onClickMinus}
          >
            <BsDashSquare />
          </button>
          <p className="cart-quantity">{quantity}</p>
          <button
            type="button"
            data-testid="plus"
            className="quantity-btn"
            onClick={onClickPlus}
          >
            <BsPlusSquare />
          </button>
        </div>

        <p className="cart-item-price">Rs {price * quantity}/-</p>
      </div>

      <button
        type="button"
        data-testid="remove"
        className="remove-btn"
        onClick={onClickRemove}
      >
        <AiFillCloseCircle size={20} />
      </button>
    </li>
  )
}

export default CartItem

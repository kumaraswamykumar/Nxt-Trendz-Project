import {useState} from 'react'
import Popup from 'reactjs-popup'
import './index.css'

const PaymentPopup = ({total, count, disabled = false}) => {
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState('')

  return (
    <Popup
      modal
      lockScroll
      trigger={
        <button type="button" className="checkout-btn" disabled={disabled}>
          Checkout
        </button>
      }
    >
      {close => (
        <div className="popup-root">
          {!orderPlaced ? (
            <>
              <h2 className="popup-title">Select Payment Method</h2>

              <div className="payment-options">
                <label className="payment-option">
                  <input type="radio" name="payment" disabled /> Card
                </label>
                <label className="payment-option">
                  <input type="radio" name="payment" disabled /> Net Banking
                </label>
                <label className="payment-option">
                  <input type="radio" name="payment" disabled /> UPI
                </label>
                <label className="payment-option">
                  <input type="radio" name="payment" disabled /> Wallet
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={selectedMethod === 'cod'}
                    onChange={() => setSelectedMethod('cod')}
                  />
                  Cash on Delivery
                </label>
              </div>

              <div className="popup-summary">
                <p>Items: {count}</p>
                <p>Total: Rs {total}/-</p>
              </div>

              <div className="popup-actions">
                <button
                  type="button"
                  className="confirm-btn"
                  disabled={selectedMethod !== 'cod'}
                  onClick={() => setOrderPlaced(true)}
                >
                  Confirm Order
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => close()}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <div className="success-view">
              <p>Your order has been placed successfully</p>
              <button
                type="button"
                className="ok-btn"
                onClick={() => {
                  setOrderPlaced(false)
                  setSelectedMethod('')
                  close()
                }}
              >
                OK
              </button>
            </div>
          )}
        </div>
      )}
    </Popup>
  )
}

export default PaymentPopup

import { useState } from 'react'
import './App.css'

function App() {
  const [price, setPrice] = useState('')
  const [discount, setDiscount] = useState('')

  const discountedPrice = () => {
    if (!price || !discount) return ''
    const discountAmount = (price * discount) / 100
    return (price - discountAmount).toFixed(2)
  }

  const savings = () => {
    if (!price || !discount) return ''
    return ((price * discount) / 100).toFixed(2)
  }

  const resetFields = () => {
    setPrice('')
    setDiscount('')
  }

  return (
    <div className="container">
      <h1>Discount Calculator</h1>

      <div className="card">
        <div className="input-group">
          <label>Original Price (₹)</label>
          <input
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Discount (%)</label>
          <input
            type="number"
            placeholder="Enter discount"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
          />
        </div>

        <div className="result">
          {price && discount ? (
            <>
              <p>
                You Save: <b>₹{savings()}</b>
              </p>
              <p>
                 Final Price: <b>₹{discountedPrice()}</b>
              </p>
            </>
          ) : (
            <p>Enter values to calculate discount</p>
          )}
        </div>

        <button className="reset-btn" onClick={resetFields}>Reset</button>
      </div>
    </div>
  )
}

export default App


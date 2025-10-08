// PaymentForm.jsx
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import './App.css'; 

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  address: yup.string().required('Address is required'),
  paymentMethod: yup.string().required('Payment method is required'),
  cardNumber: yup.string()
    .when('paymentMethod', {
      is: 'credit_card',
      then: (s) => s.required('Card number is required').length(16, 'Must be 16 digits')
    }),
  expiryDate: yup.string()
    .when('paymentMethod', {
      is: 'credit_card',
      then: (s) => s.required('Expiry date is required')
    }),
  cvv: yup.string()
    .when('paymentMethod', {
      is: 'credit_card',
      then: (s) => s.required('CVV is required').length(3, 'Must be 3 digits')
    }),
}).required();

const PaymentForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [items] = useState([
    { description: 'UI Design Service', quantity: 1, price: 0 }
  ]);

  const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const finalTotal = total;

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'credit_card',
      cardNumber: '',
      expiryDate: '',
      cvv: ''
    }
  });

  const onSubmit = (data) => {
    console.log('Payment ', { ...data, amount: finalTotal });
    setIsSubmitted(true);
  };

  return (
    <div className="payment-container">
      <div className="payment-card">

        {/* Header */}
        <header className="payment-header">
          <h1 className="payment-title">Payment Invoice</h1>
          <p className="payment-subtitle">Complete your details to confirm payment</p>
        </header>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit(onSubmit)} className="payment-form">

            {/* Left Side: Customer & Payment Info */}
            <div className="payment-form-left">

              {/* Customer Info */}
              <section className="form-section">
                <h2 className="section-title">👤 Customer Information</h2>
                <div className="form-group">
                  <label>Name</label>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <>
                        <input
                          {...field}
                          type="text"
                          placeholder="Enter your full name"
                          className="form-input"
                        />
                        {errors.name && <span className="error">{errors.name.message}</span>}
                      </>
                    )}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <>
                        <input
                          {...field}
                          type="email"
                          placeholder="example@email.com"
                          className="form-input"
                        />
                        {errors.email && <span className="error">{errors.email.message}</span>}
                      </>
                    )}
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <>
                        <input
                          {...field}
                          type="tel"
                          placeholder="+249 *******"
                          className="form-input"
                        />
                        {errors.phone && <span className="error">{errors.phone.message}</span>}
                      </>
                    )}
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <Controller
                    name="address"
                    control={control}
                    render={({ field }) => (
                      <>
                        <textarea
                          {...field}
                          rows="3"
                          placeholder="Dubia, UAE"
                          className="form-input"
                        ></textarea>
                        {errors.address && <span className="error">{errors.address.message}</span>}
                      </>
                    )}
                  />
                </div>
              </section>

              {/* Payment Method */}
              <section className="form-section">
                <h2 className="section-title">💳 Payment Method</h2>
                <Controller
                  name="paymentMethod"
                  control={control}
                  render={({ field }) => (
                    <div className="radio-group">
                      {[
                        { value: 'credit_card', label: 'Credit Card' },
                        { value: 'paypal', label: 'PayPal' },
                        { value: 'stc_pay', label: 'STC Pay' }
                      ].map((method) => (
                        <label key={method.value} className="radio-label">
                          <input
                            type="radio"
                            {...field}
                            value={method.value}
                            checked={field.value === method.value}
                          />
                          <span>{method.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                />

                {/* Credit Card Fields */}
                {control._fields.paymentMethod?.value === 'credit_card' && (
                  <div className="card-details">
                    <div className="form-group">
                      <label>Card Number</label>
                      <Controller
                        name="cardNumber"
                        control={control}
                        render={({ field }) => (
                          <>
                            <input
                              {...field}
                              type="text"
                              inputMode="numeric"
                              maxLength="16"
                              placeholder="1234 5678 9012 3456"
                              className="form-input"
                            />
                            {errors.cardNumber && <span className="error">{errors.cardNumber.message}</span>}
                          </>
                        )}
                      />
                    </div>

                    <div className="grid-2">
                      <div className="form-group">
                        <label>Expiry Date</label>
                        <Controller
                          name="expiryDate"
                          control={control}
                          render={({ field }) => (
                            <>
                              <input
                                {...field}
                                type="month"
                                className="form-input"
                              />
                              {errors.expiryDate && <span className="error">{errors.expiryDate.message}</span>}
                            </>
                          )}
                        />
                      </div>

                      <div className="form-group">
                        <label>CVV</label>
                        <Controller
                          name="cvv"
                          control={control}
                          render={({ field }) => (
                            <>
                              <input
                                {...field}
                                type="password"
                                inputMode="numeric"
                                maxLength="3"
                                placeholder="123"
                                className="form-input"
                              />
                              {errors.cvv && <span className="error">{errors.cvv.message}</span>}
                            </>
                          )}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </section>

              <button type="submit" className="submit-btn">
                Pay Now - {finalTotal} SD
              </button>
            </div>

            {/* Right Side: Invoice Summary */}
            <aside className="payment-summary">
              <h3 className="summary-title">Invoice Summary</h3>
              <ul className="summary-items">
                {items.map((item, i) => (
                  <li key={i} className="summary-item">
                    <span>{item.description}</span>
                    <span>{(item.quantity * item.price).toFixed(2)} SD</span>
                  </li>
                ))}
              </ul>
              <div className="summary-total">
                <strong>Total:</strong>
                <strong>{finalTotal.toFixed(2)} SD</strong>
              </div>
            </aside>

          </form>
        ) : (
          /* Success State */
          <div className="success-screen">
            <div className="success-icon">
              <svg xmlns="http://www.paymentForm.com.amged" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="success-title">Payment Successful!</h2>
            <p className="success-message">
              Your request has been received. A confirmation email will be sent shortly.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default PaymentForm;
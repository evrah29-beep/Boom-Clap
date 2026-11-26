import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { CheckCircle2, CreditCard, Lock, ShoppingBag, Truck } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { FashionArtwork } from '../components/FashionArtwork';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, clearCart, recordOrder } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('246');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const shippingCost =
    cartSubtotal >= STORE_CONFIG.freeShippingThreshold || cartSubtotal === 0 ? 0 : 5.95;
  const orderTotal = cartSubtotal + shippingCost;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.trim().length < 7) next.phone = 'Please enter a contact phone.';
    if (!address.trim()) next.address = 'Please enter your street address.';
    if (!city.trim()) next.city = 'City is required.';
    if (!postalCode.trim()) next.postalCode = 'Postal code is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const orderId = `LM-${Math.floor(10000 + Math.random() * 89999)}`;
    const totalItems = cart.reduce((s, item) => s + item.quantity, 0);

    recordOrder({
      id: orderId,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      total: orderTotal,
      itemsCount: totalItems,
      paymentMethod,
      status: 'Confirmed — Preparing Shipment',
    });

    setConfirmedTotal(orderTotal);
    setConfirmedOrderId(orderId);
    clearCart();

    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#A85D66', '#F3E3E0', '#E5B869', '#FFFFFF'],
    });
  };

  if (confirmedOrderId) {
    return (
      <div className="min-h-[75vh] bg-[#FDFBFA] flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white rounded-3xl border border-[#EFE7E3] p-8 sm:p-10 text-center shadow-[0_14px_38px_rgba(43,35,38,0.06)]">
          <div className="w-16 h-16 rounded-full bg-[#F7E9E6] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8 text-[#A85D66]" />
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66]">
            ORDER CONFIRMED
          </p>
          <h1 className="font-serif-display text-3xl text-[#2B2326] mt-2">
            Thank You, {fullName.split(' ')[0] || 'Lovely'} ♡
          </h1>
          <p className="text-sm text-[#6E5F63] mt-3 leading-relaxed">
            Order <strong className="text-[#2B2326] tabular-nums">{confirmedOrderId}</strong> is
            confirmed and our atelier is preparing your parcel. A demo confirmation summary has
            been saved to your Account drawer.
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-[#F8F1EE] text-sm flex items-center justify-between">
            <span className="text-[#6E5F63]">
              Total ({paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Demo'})
            </span>
            <span className="font-semibold text-[#2B2326] tabular-nums">
              {STORE_CONFIG.currencySymbol}
              {confirmedTotal.toFixed(2)}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/shop"
              className="px-7 py-3 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="px-7 py-3 rounded-full border border-[#E5D7D3] text-[#2B2326] hover:border-[#A85D66] text-sm font-medium transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[65vh] bg-[#FDFBFA] flex items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-[#F7E9E6] flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7 text-[#A85D66]" />
          </div>
          <h1 className="font-serif-display text-3xl text-[#2B2326]">Your bag is empty</h1>
          <p className="text-sm text-[#6E5F63] mt-2">
            Add your favorite pieces before proceeding to checkout.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-7 py-3 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFBFA] min-h-screen py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-1">
            DEMO CHECKOUT
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#2B2326]">
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-[#EFE7E3] p-6 sm:p-7 space-y-4">
              <h2 className="font-serif-display text-xl text-[#2B2326]">Shipping Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Claire Laurent"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#A85D66] mt-1">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                  />
                  {errors.email && <p className="text-xs text-[#A85D66] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                />
                {errors.phone && <p className="text-xs text-[#A85D66] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="418 Mercer St, Apt 4B"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                />
                {errors.address && (
                  <p className="text-xs text-[#A85D66] mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                  />
                  {errors.city && <p className="text-xs text-[#A85D66] mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10013"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-[#A85D66] mt-1">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Option (COD or Mock Card UI) */}
            <div className="bg-white rounded-2xl border border-[#EFE7E3] p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl text-[#2B2326]">Payment Method</h2>
                <span className="text-[11px] text-[#7A6B6F] inline-flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#A85D66]" />
                  Demo preview · No real charge
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-[#A85D66] bg-[#F8F1EE]'
                      : 'border-[#E5D7D3] hover:border-[#A85D66]'
                  }`}
                >
                  <Truck className="w-5 h-5 text-[#A85D66] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#2B2326]">Cash on Delivery</p>
                    <p className="text-xs text-[#6E5F63] mt-0.5">Pay when your parcel arrives</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#A85D66] bg-[#F8F1EE]'
                      : 'border-[#E5D7D3] hover:border-[#A85D66]'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#A85D66] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#2B2326]">Card Preview</p>
                    <p className="text-xs text-[#6E5F63] mt-0.5">Simulated card checkout UI</p>
                  </div>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="pt-2 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3D40] mb-1">
                      Card Number (Mock)
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm tabular-nums focus:outline-none focus:border-[#A85D66]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#4A3D40] mb-1">
                        Expiry
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm tabular-nums focus:outline-none focus:border-[#A85D66]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4A3D40] mb-1">CVC</label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm tabular-nums focus:outline-none focus:border-[#A85D66]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EFE7E3] p-6 sm:p-7 space-y-5 lg:sticky lg:top-28">
            <h2 className="font-serif-display text-xl text-[#2B2326]">Order Summary</h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-14 h-16 rounded-xl overflow-hidden shrink-0">
                    <FashionArtwork
                      garmentType={item.garmentType}
                      colorHex={item.colorHex}
                      accentHex={item.accentHex}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#2B2326] truncate">{item.name}</p>
                    <p className="text-xs text-[#6E5F63]">
                      {item.colorName} · {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-[#2B2326] tabular-nums">
                    {STORE_CONFIG.currencySymbol}
                    {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#EFE7E3] space-y-2 text-sm">
              <div className="flex justify-between text-[#6E5F63]">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {STORE_CONFIG.currencySymbol}
                  {cartSubtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[#6E5F63]">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shippingCost === 0
                    ? 'Free'
                    : `${STORE_CONFIG.currencySymbol}${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#2B2326] pt-2 border-t border-[#F2EAE6]">
                <span>Total</span>
                <span className="tabular-nums text-[#A85D66]">
                  {STORE_CONFIG.currencySymbol}
                  {orderTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium shadow-[0_8px_20px_rgba(168,93,102,0.25)] transition-colors cursor-pointer"
            >
              Place Demo Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

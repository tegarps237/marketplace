'use client'
import { useState } from 'react'

export default function Page() {
  const checkoutItems = [
    {
      id: 1,
      title: 'Elegant Silk Dress',
      price: 1200000,
      quantity: 1,
      image: '/images/women/women1.jpg'
    },
    {
      id: 2,
      title: 'Leather Handbag',
      price: 850000,
      quantity: 1,
      image: '/images/women/women1.jpg'
    }
  ]

  const totalPrice = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: '',
    notes: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Checkout data:', formData)
    alert('Pesanan Anda telah diproses!')
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 section-card">
      <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

      {/* Ringkasan Produk */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-3">Order Summary</h3>
        <div className="space-y-4">
          {checkoutItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 border-b pb-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-gray-500">
                  {item.quantity} × Rp {item.price.toLocaleString('id-ID')}
                </p>
              </div>
              <p className="font-semibold">
                Rp {(item.price * item.quantity).toLocaleString('id-ID')}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-lg font-semibold">
          <span>Total:</span>
          <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
        </div>
      </div>

      {/* Form Checkout */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Nama Lengkap"
          required
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          className="w-full p-3 border rounded"
          placeholder="Email"
          required
        />
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Nomor Telepon"
          required
        />
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Alamat Lengkap"
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-3 border rounded"
            placeholder="Kota"
            required
          />
          <input
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            className="w-full p-3 border rounded"
            placeholder="Kode Pos"
            required
          />
        </div>
        <select
          name="paymentMethod"
          value={formData.paymentMethod}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          required
        >
          <option value="">Pilih Metode Pembayaran</option>
          <option value="transfer">Transfer Bank</option>
          <option value="cod">Cash on Delivery</option>
          <option value="ewallet">E-Wallet (OVO, Dana, GoPay)</option>
        </select>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Catatan Tambahan (Opsional)"
        />
        <button
          type="submit"
          className="w-full py-3 bg-accent text-white rounded hover:opacity-90 transition"
        >
          Proses Checkout
        </button>
      </form>
    </div>
  )
}

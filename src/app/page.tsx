// Simplified logic for your Booking Form component
"use client";
import { useState } from 'react';
import { ROOMS } from '@/constants/rooms';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    roomType: ROOMS[0].name,
    checkIn: '',
    checkOut: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Save to our database
    const res = await fetch('/api/inquiry', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      // 2. Generate WhatsApp message
      const message = `New Booking Inquiry from Website!
---
Name: ${formData.name}
Room: ${formData.roomType}
Dates: ${formData.checkIn} to ${formData.checkOut}
Discount: 5% Direct Booking Applied
---
Is this available?`;

      const whatsappUrl = `https://wa.me/2519XXXXXXXX?text=${encodeURIComponent(message)}`;
      
      // 3. Redirect to WhatsApp
      window.location.href = whatsappUrl;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 border rounded-lg">
      <h2 className="text-xl font-bold">Book Directly & Save 5%</h2>
      <input 
        type="text" 
        placeholder="Your Name" 
        required 
        className="p-2 border rounded"
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      <input 
        type="tel" 
        placeholder="WhatsApp Number (with country code)" 
        required 
        className="p-2 border rounded"
        onChange={(e) => setFormData({...formData, phone: e.target.value})}
      />
      <select 
        className="p-2 border rounded"
        onChange={(e) => setFormData({...formData, roomType: e.target.value})}
      >
        {ROOMS.map(room => <option key={room.id} value={room.name}>{room.name} - {room.price}$</option>)}
      </select>
      <div className="flex gap-2">
        <input 
          type="date" 
          required 
          className="p-2 border rounded w-1/2"
          onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
        />
        <input 
          type="date" 
          required 
          className="p-2 border rounded w-1/2"
          onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
        />
      </div>
      <button type="submit" className="bg-green-600 text-white p-3 rounded-font-bold">
        Check Availability via WhatsApp
      </button>
    </form>
  );
}
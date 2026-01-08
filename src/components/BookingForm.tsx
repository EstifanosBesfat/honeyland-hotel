"use client";
import { useState } from "react";
import { ROOMS } from "@/constants/rooms";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    roomType: ROOMS[0].name,
    checkIn: "",
    checkOut: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation: Checkout must be after Checkin
    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      setError("Check-out must be after check-in");
      return;
    }

    setLoading(true);

    try {
      // 1. Save to Supabase via our API
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save inquiry");

      // 2. Build WhatsApp Link
      const message = `Hi Honeyland Hotel! I'd like to book:
Room: ${formData.roomType}
Dates: ${formData.checkIn} to ${formData.checkOut}
Guest Name: ${formData.name}
(Direct booking 5% discount applied)`;

      const whatsappUrl = `https://wa.me/251904674965?text=${encodeURIComponent(
        message
      )}`;

      // 3. Redirect
      window.location.href = whatsappUrl;
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col gap-4"
    >
      <h3 className="text-xl font-bold text-gray-800">
        Direct Booking Inquiry
      </h3>
      <p className="text-sm text-green-600 font-medium">
        ✨ Get 5% off by booking via WhatsApp
      </p>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 p-2 rounded">{error}</p>
      )}

      <input
        type="text"
        placeholder="Full Name"
        required
        className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />

      <input
        type="tel"
        placeholder="WhatsApp Phone (e.g. +251...)"
        required
        className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />

      <select
        className="p-3 border rounded-lg bg-white"
        onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
      >
        {ROOMS.map((room) => (
          <option key={room.id} value={room.name}>
            {room.name} - ${room.price}/night
          </option>
        ))}
      </select>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="text-xs text-gray-500">Check-in</label>
          <input
            type="date"
            min={today}
            required
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setFormData({ ...formData, checkIn: e.target.value })
            }
          />
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500">Check-out</label>
          <input
            type="date"
            min={formData.checkIn || today}
            required
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setFormData({ ...formData, checkOut: e.target.value })
            }
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg transition-all disabled:opacity-50"
      >
        {loading ? "Saving..." : "Check Availability on WhatsApp"}
      </button>
    </form>
  );
}

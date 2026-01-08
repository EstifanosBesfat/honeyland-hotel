import BookingForm from '@/components/BookingForm';
import { ROOMS } from '@/constants/rooms';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center text-white text-center p-6 bg-green-900">
        <div className="z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Honeyland Hotel</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-100">
            Direct Booking System - Lalibela, Ethiopia
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">
        {/* Left Side: Room List */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Our Rooms</h2>
          <div className="flex flex-col gap-8">
            {ROOMS.map(room => (
              <div key={room.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
                    <span className="text-green-700 font-bold text-lg">${room.price}/night</span>
                  </div>
                  <p className="text-gray-600 mb-4">{room.description}</p>
                  <div className="flex gap-2">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">Free WiFi</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">Breakfast Inc.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Booking Form */}
        <div className="relative">
          <div className="md:sticky md:top-8">
            <BookingForm />
            <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
              <h4 className="font-bold text-blue-800 mb-1 italic">Exclusive Direct Offer:</h4>
              <ul className="text-sm text-blue-700 list-disc list-inside">
                <li>Extra 5% discount applied automatically</li>
                <li>Free airport shuttle from Lalibela Airport</li>
                <li>Priority check-in</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
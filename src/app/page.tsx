import BookingForm from '@/components/BookingForm';
import Image from 'next/image';
import { ROOMS, AMENITIES } from '@/constants/rooms';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* 1. Hero Section */}
      <section className="relative h-[60vh] w-full flex items-center justify-center">
        <Image 
          src="/images/garden_dining_experience.webp" 
          alt="Honeyland Hotel Lalibela"
          fill
          priority
          className="object-cover brightness-50"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Honeyland Hotel
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-medium">
            Your home in Lalibela. Experience comfort with our on-site restaurant, 
            supermarket, and souvenir shop.
          </p>
        </div>
      </section>

      {/* 2. Amenities Highlight (The "Unique Selling Points") */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {AMENITIES.map((item) => (
              <div key={item.name} className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <span className="text-3xl mb-2">{item.icon}</span>
                <h4 className="font-bold text-gray-800">{item.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-12">
        {/* 3. Room List (Left Side - 2 columns on desktop) */}
        <div className="md:col-span-2 space-y-12">
          <h2 className="text-3xl font-bold border-l-4 border-green-600 pl-4">Our Rooms</h2>
          
          <div className="grid gap-10">
            {ROOMS.map((room) => (
              <div key={room.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="relative h-72 w-full">
                  <Image 
                    src={room.images[0]} 
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full font-bold text-green-700 shadow-md">
                    ${room.price}/night
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{room.name}</h3>
                  <p className="text-gray-600 mb-6">{room.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {room.features.map(f => (
                      <span key={f} className="text-[11px] font-bold uppercase tracking-wider bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 4. Restaurant & Shop Info */}
          <div className="mt-16 bg-green-900 text-white rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="relative h-48 w-full md:w-1/2 rounded-xl overflow-hidden">
              <Image 
                src="/images/hotel-restaurant-dining.webp" 
                alt="Dining at Honeyland"
                fill
                className="object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold mb-4">More than just a stay</h3>
              <p className="text-green-100 text-sm leading-relaxed">
                Enjoy authentic Ethiopian cuisine in our restaurant, buy fresh supplies 
                at our on-site supermarket, or find the perfect handmade gift at our 
                souvenir shop—all without leaving the hotel grounds.
              </p>
            </div>
          </div>
        </div>

        {/* 5. Sticky Booking Form (Right Side) */}
        <div className="relative">
          <div className="sticky top-8">
            <div className="bg-green-50 p-4 rounded-t-xl border-t border-l border-r border-green-100">
              <p className="text-green-800 text-sm font-bold flex items-center gap-2">
                ⭐ Best Price Guaranteed Direct
              </p>
            </div>
            <BookingForm />
            
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg text-blue-800 border border-blue-100">
                <span className="text-xl">📍</span>
                <p className="text-sm font-medium text-blue-900">
                  Located near the Rock-Hewn Churches, Lalibela.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center mt-20">
        <p className="text-white font-bold mb-2">Honeyland Hotel Lalibela</p>
        <p className="text-sm">Direct Booking System &copy; {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
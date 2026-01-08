export const ROOMS = [
  {
    id: "family-suite",
    name: "Family Suite",
    price: 70,
    description:
      "Spacious room with a family-size bed and a stunning mountain view balcony.",
    images: [
      "/images/bed-family-size.webp",
      "/images/view-balcony-mountain.webp",
    ],
    features: ["King Bed", "Private Balcony", "Mountain View"],
  },
  {
    id: "triple-comfort",
    name: "Triple Comfort Room",
    price: 60,
    description:
      "Perfect for groups or friends. Three single beds with large windows.",
    images: ["/images/room-triple-bed.webp", "/images/view-window.webp"],
    features: ["3 Beds", "City View", "WiFi"],
  },
  {
    id: "twin-standard",
    name: "Standard Twin Room",
    price: 45,
    description: "Comfortable twin beds with traditional decor and hot shower.",
    images: ["/images/room-twin-bed.webp", "/images/room-bathroom-clean.webp"],
    features: ["2 Beds", "Hot Shower", "Breakfast"],
  },
];

export const HOTEL_DESCRIPTION =
  "Honeyland Hotel — Your home in Lalibela. Experience comfort with our on-site restaurant, supermarket, and souvenir shop.";

export const AMENITIES = [
  {
    name: "Restaurant",
    desc: "Delicious local meals",
    icon: "🍲",
    img: "/images/hotel-restaurant-dining.webp",
  },
  {
    name: "Supermarket",
    desc: "On-site convenience",
    icon: "🛒",
    img: "/images/hotel-supermarket.webp",
  },
  {
    name: "Souvenir Shop",
    desc: "Local handicrafts",
    icon: "🎁",
    img: "/images/hotel-souvenir-shop.webp",
  },
  { name: "Airport Shuttle", desc: "Pickup/dropoff", icon: "🚐", img: null },
];

import React, { useState } from "react";

// --- Minimal inline UI components ---
function Card({ children, className = "" }) {
  return <div className={`bg-white rounded-xl shadow-md overflow-hidden ${className}`}>{children}</div>;
}
function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}
function CardFooter({ children, className = "" }) {
  return <div className={`p-4 border-t flex justify-between items-center ${className}`}>{children}</div>;
}
function Button({ children, onClick, className = "", variant = "default", type = "button" }) {
  const base =
    variant === "outline"
      ? "border border-gray-400 text-gray-700 hover:bg-gray-100"
      : "bg-indigo-600 text-white hover:bg-indigo-700";
  return (
    <button type={type} onClick={onClick} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${base} ${className}`}>
      {children}
    </button>
  );
}
function Input({ className = "", ...props }) {
  return <input {...props} className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 ${className}`} />;
}
function Textarea({ className = "", ...props }) {
  return <textarea {...props} className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 ${className}`} />;
}
function Dialog({ open, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg">{children}</div>
    </div>
  );
}
function DialogHeader({ children }) {
  return <div className="p-4 border-b">{children}</div>;
}
function DialogTitle({ children }) {
  return <h2 className="text-lg font-semibold">{children}</h2>;
}
function DialogContent({ children }) {
  return <div className="p-4">{children}</div>;
}

// --- Hotels Data (22 Hotels across 5 Cities) ---
const initialHotels = [
  {
    city: "Mumbai",
    hotels: [
      { name: "Marine View Retreat", image: "https://i.pinimg.com/1200x/dd/42/4d/dd424dc56e9a52feb0b3d8cd2eaf6560.jpg", price: 8600, reviews: [ { name: "Ananya", text: "Loved the sea view and service!", rating: 5 } ] },
      { name: "Gateway Palace", image: "https://i.pinimg.com/1200x/b8/f6/03/b8f603b067b251e7625ff52a8f1ef51a.jpg", price: 9800, reviews: [ { name: "Raj", text: "Great location near Gateway!", rating: 4 } ] },
      { name: "Sunset Bay Resort", image: "https://i.pinimg.com/1200x/c0/38/af/c038af52d38d20e9422ffaa8a4981c42.jpg", price: 10400, reviews: [ { name: "Meera", text: "Perfect for family vacation.", rating: 5 } ] },
      { name: "Crescent Towers", image: "https://i.pinimg.com/736x/6c/13/d0/6c13d0d0f0f6a77b1c83d88069451fc3.jpg", price: 7600, reviews: [ { name: "Suresh", text: "Spacious rooms and helpful staff.", rating: 4 } ] },
      { name: "Oberon Heights", image: "https://i.pinimg.com/1200x/9a/d3/db/9ad3db6059cea0da7c9444470e2e3a4b.jpg", price: 11100, reviews: [ { name: "Kiran", text: "Premium experience, worth the price!", rating: 5 } ] },
    ],
  },
  {
    city: "Bengaluru",
    hotels: [
      { name: "Garden Residency", image: "https://i.pinimg.com/736x/56/d3/42/56d342e98fef53fb7eed76c565cc03fe.jpg", price: 7900, reviews: [ { name: "Deepa", text: "Loved the garden vibes!", rating: 4 } ] },
      { name: "Tech Park Suites", image: "https://i.pinimg.com/736x/ad/93/30/ad933042c30ac2ca8aed577b1d72d114.jpg", price: 9200, reviews: [ { name: "Arjun", text: "Close to IT hubs, very convenient.", rating: 5 } ] },
      { name: "Silicon Valley Stay", image: "https://i.pinimg.com/736x/ef/f6/69/eff669ab3b79c41f96b21deeb8609b59.jpg", price: 7300, reviews: [ { name: "Sneha", text: "Budget-friendly luxury.", rating: 4 } ] },
      { name: "Breeze Inn Bengaluru", image: "https://i.pinimg.com/736x/58/a6/1f/58a61f423d8cdea155aace1dcc2ab18d.jpg", price: 8600, reviews: [ { name: "Vikram", text: "Great service and food!", rating: 5 } ] },
    ],
  },
  {
    city: "Chennai",
    hotels: [
      { name: "Marina Pearl Hotel", image: "https://i.pinimg.com/736x/78/11/b9/7811b93f58e70daaf48cb6981934a6a3.jpg", price: 9600, reviews: [ { name: "Lakshmi", text: "Marina beach view is stunning.", rating: 5 } ] },
      { name: "Ocean Breeze Resort", image: "https://i.pinimg.com/736x/79/e6/6f/79e66fc8316479da9d269bf6bc308345.jpg", price: 8900, reviews: [ { name: "Ramesh", text: "Loved the pool and spa!", rating: 4 } ] },
      { name: "Royal Chennai Grand", image: "https://i.pinimg.com/1200x/64/28/8e/64288e5f7bc8d239ac2b5219115490e7.jpg", price: 11500, reviews: [ { name: "Geetha", text: "Excellent stay and food options.", rating: 5 } ] },
      { name: "Bayfront Residency", image: "https://i.pinimg.com/736x/42/3b/eb/423beba0fc90c344d92c1dfb61d01156.jpg", price: 7800, reviews: [ { name: "Hari", text: "Perfect weekend getaway.", rating: 4 } ] },
      { name: "Temple City Suites", image: "https://i.pinimg.com/1200x/a4/c8/6f/a4c86f699a9d507cce5ee1b1b008d032.jpg", price: 9400, reviews: [ { name: "Shivani", text: "Close to temples, very cultural.", rating: 5 } ] },
    ],
  },
  {
    city: "Goa",
    hotels: [
      { name: "Beach Paradise Resort", image: "https://i.pinimg.com/736x/d9/a3/1c/d9a31cae103c4bdd5254aee35a722cd2.jpg", price: 12000, reviews: [ { name: "Anil", text: "Best beachside resort ever!", rating: 5 } ] },
      { name: "Ocean Retreat Goa", image: "https://i.pinimg.com/1200x/8a/8b/33/8a8b330d23bda03bebeedd338fea3ca2.jpg", price: 9500, reviews: [ { name: "Divya", text: "Loved the nightlife nearby.", rating: 4 } ] },
      { name: "Lagoon Bay Hotel", image: "https://i.pinimg.com/1200x/90/c2/d4/90c2d4e7e51bb01e1dc85a96f1847ef3.jpg", price: 13400, reviews: [ { name: "Sonia", text: "Peaceful and luxurious.", rating: 5 } ] },
      { name: "Seashell Sands", image: "https://i.pinimg.com/1200x/f6/ea/6d/f6ea6d1f3544ff10b1f21623d550d101.jpg", price: 10500, reviews: [ { name: "Rahul", text: "Beautiful property with great staff.", rating: 5 } ] },
    ],
  },
  {
    city: "Delhi",
    hotels: [
      { name: "Capital Palace Delhi", image: "https://i.pinimg.com/736x/71/70/e8/7170e81f9376d5db36e200c793244b04.jpg", price: 8900, reviews: [ { name: "Isha", text: "Right in the heart of Delhi!", rating: 4 } ] },
      { name: "Royal Delhi Grand", image: "https://i.pinimg.com/1200x/5b/66/9c/5b669cfb5f19d00e414bdc14324fc11e.jpg", price: 12500, reviews: [ { name: "Mohit", text: "True luxury experience.", rating: 5 } ] },
      { name: "Heritage Residency", image: "https://i.pinimg.com/1200x/1e/68/bd/1e68bd1cc4de17f8148eca296748e7f4.jpg", price: 9700, reviews: [ { name: "Neha", text: "Loved the heritage style rooms.", rating: 4 } ] },
      { name: "Imperial Heights", image: "https://i.pinimg.com/1200x/9c/dc/54/9cdc54a0ceec6c9a7ed6b71b108154d9.jpg", price: 8800, reviews: [ { name: "Sameer", text: "Perfect stay for business trip.", rating: 5 } ] },
    ],
  },
];

// --- Testimonials ---
const websiteReviews = [
  { name: "Amit Shah", review: "Royal Stays India gave us a premium experience!", rating: 5 },
  { name: "Priya Mehra", review: "Easy to find hotels across cities, loved the UI!", rating: 4 },
  { name: "Rohit Verma", review: "The booking was smooth and secure.", rating: 5 },
];

export default function App() {
  const [hotelData, setHotelData] = useState(initialHotels);
  const [search, setSearch] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [activeBooking, setActiveBooking] = useState(null);
  // <-- added checkIn and checkOut here
  const [bookingDetails, setBookingDetails] = useState({ name: "", email: "", phone: "", guests: 1, checkIn: "", checkOut: "" });
  const [showSuccess, setShowSuccess] = useState(false);
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // search + suggestions
  const allOptions = hotelData.flatMap(c => [c.city, ...c.hotels.map(h => h.name)]);
  const uniqueOptions = Array.from(new Set(allOptions));
  const normalizedSearch = search.trim().toLowerCase();
  const filteredCities = normalizedSearch
    ? hotelData.filter(c => c.city.toLowerCase().includes(normalizedSearch) || c.hotels.some(h => h.name.toLowerCase().includes(normalizedSearch)))
    : hotelData;
  const suggestions = normalizedSearch
    ? uniqueOptions.filter(opt => opt.toLowerCase().includes(normalizedSearch)).slice(0, 10)
    : [];

  const getHotelObject = (pointer) => {
    if (!pointer) return null;
    const city = hotelData.find(c => c.city === pointer.city);
    return city?.hotels[pointer.hotelIndex] || null;
  };

  // compute nights from checkIn/checkOut; minimum 1 night
  const calculateNights = () => {
    if (!bookingDetails.checkIn || !bookingDetails.checkOut) return 1;
    const inDate = new Date(bookingDetails.checkIn);
    const outDate = new Date(bookingDetails.checkOut);
    const diff = Math.ceil((outDate - inDate) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  // total now includes nights
  const totalAmount = (pointer, guests) => {
    const h = getHotelObject(pointer);
    const nights = calculateNights();
    return h ? h.price * (guests || 1) * nights : 0;
  };

  const openBookingModal = (city, hotelIndex) => {
    setSelectedHotel({ city, hotelIndex });
    setBookingDetails({ name: "", email: "", phone: "", guests: 1, checkIn: "", checkOut: "" });
    setShowSuggestions(false);
  };
  const confirmBooking = () => {
    // require check-in and check-out
    if (!bookingDetails.checkIn || !bookingDetails.checkOut) {
      alert("Please select both check-in and check-out dates.");
      return;
    }
    // ensure check-out after check-in
    const inD = new Date(bookingDetails.checkIn);
    const outD = new Date(bookingDetails.checkOut);
    if (outD <= inD) {
      alert("Check-out must be after check-in.");
      return;
    }

    setActiveBooking(selectedHotel);
    setShowSuccess(true);
    setSelectedHotel(null);
    // keep bookingDetails so success dialog and review use them
  };
  const submitReview = () => {
    if (!activeBooking || !review.trim() || rating <= 0) {
      // if user tries to submit prematurely, silently ignore or you can alert
      if (!activeBooking) alert("You must make a booking before submitting a review.");
      return;
    }
    setHotelData(prev => prev.map(cityBlock => {
      if (cityBlock.city !== activeBooking.city) return cityBlock;
      return {
        ...cityBlock,
        hotels: cityBlock.hotels.map((h, idx) =>
          idx === activeBooking.hotelIndex
            ? { ...h, reviews: [...h.reviews, { name: bookingDetails.name || "Guest", text: review.trim(), rating }] }
            : h
        )
      };
    }));
    // clear inputs and close
    setReview(""); setRating(0); setShowSuccess(false); setActiveBooking(null);
    // optional: reset bookingDetails if you want
    setBookingDetails({ name: "", email: "", phone: "", guests: 1, checkIn: "", checkOut: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <header className="bg-gradient-to-r from-purple-700 to-indigo-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-extrabold">Royal Stays India</h1>
          <p className="mt-1 text-lg opacity-90">Luxury hotels across Mumbai, Bengaluru, Chennai, Goa & Delhi</p>

          {/* Search */}
          <div className="mt-6 relative w-full max-w-md">
            <Input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
              placeholder="Search city or hotel..."
              className="w-full bg-black text-white placeholder-gray-400 border border-gray-700"
            />

            {showSuggestions && (
              <ul className="absolute left-0 right-0 bg-white text-black rounded-md shadow-lg mt-2 z-40 max-h-56 overflow-auto">
                {suggestions.length > 0 ? (
                  suggestions.map((s, i) => (
                    <li
                      key={i}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => { setSearch(s); setShowSuggestions(false); }}
                    >
                      {s}
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-2 text-gray-500">No results found</li>
                )}
              </ul>
            )}
          </div>
        </div>
      </header>

      {/* About + FAQ */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-3">About Royal Stays India</h2>
          <p className="text-gray-700 leading-relaxed">
            Royal Stays India operates premium hotels across India with a focus on personalized service, elegant design and memorable experiences.
          </p>
          <div className="mt-4 text-sm text-gray-700">
            <p>✉️ Email: contact@royalstaysindia.com</p>
            <p>☎️ Phone: +91 98765 43210</p>
            <p>📍 Location: Pan India Operations</p>
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-2">FAQ</h3>
          <ul className="space-y-2 text-gray-700">
            {/* You asked earlier to remove check-in/out line from FAQ. If you want it removed uncomment the next lines:
                <li><strong>Check-in / Check-out:</strong> 2:00 PM · 11:00 AM</li>
            */}
            <li><strong>Cancellation:</strong> Free up to 24h before check-in</li>
            <li><strong>Payment:</strong> Credit/debit cards & UPI accepted</li>
            <li><strong>Support:</strong> 24/7 at +91 98765 43210</li>
          </ul>
        </div>
      </section>

      {/* Hotels */}
      <main className="max-w-6xl mx-auto px-6 pb-16">
        {filteredCities.map((cityBlock, idx) => (
          <section key={idx} className="mb-12">
            <h2 className="text-2xl font-bold mb-6">{cityBlock.city}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {cityBlock.hotels.map((hotel, hIdx) => (
                <Card key={hIdx} className="hover:scale-105 transition-transform">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-48 object-cover" />
                  <CardContent>
                    <h3 className="text-lg font-bold">{hotel.name}</h3>
                    <p className="text-gray-600">₹{hotel.price.toLocaleString()} / night</p>
                    <p className="text-sm text-gray-500">{hotel.reviews.length} review(s)</p>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={() => openBookingModal(cityBlock.city, hIdx)}>Book Now</Button>
                    <Button variant="outline">Visit</Button>
                  </CardFooter>
                  {hotel.reviews.length > 0 && (
                    <div className="p-3 border-t text-sm bg-gray-50">
                      {hotel.reviews.slice(0,3).map((r, i) => (
                        <div key={i} className="mb-1">
                          <strong>{r.name}</strong>
                          <p className="text-sm">{r.text} · ⭐{r.rating}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Booking Dialog */}
      <Dialog open={!!selectedHotel}>
        <DialogHeader>
          <DialogTitle>Book {getHotelObject(selectedHotel)?.name}</DialogTitle>
        </DialogHeader>
        {selectedHotel && (
          <DialogContent>
            <div className="space-y-3">
              <Input placeholder="Your Name" value={bookingDetails.name} onChange={(e) => setBookingDetails({ ...bookingDetails, name: e.target.value })} />
              <Input placeholder="Your Email" value={bookingDetails.email} onChange={(e) => setBookingDetails({ ...bookingDetails, email: e.target.value })} />
              <Input placeholder="Phone Number" value={bookingDetails.phone} onChange={(e) => setBookingDetails({ ...bookingDetails, phone: e.target.value })} />
              <Input type="number" min={1} placeholder="Guests" value={bookingDetails.guests} onChange={(e) => setBookingDetails({ ...bookingDetails, guests: parseInt(e.target.value || 1) })} />

              {/* NEW: Check-in & Check-out date pickers */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600">Check-in</label>
                  <Input type="date" value={bookingDetails.checkIn} onChange={(e) => setBookingDetails({ ...bookingDetails, checkIn: e.target.value })} />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Check-out</label>
                  <Input type="date" value={bookingDetails.checkOut} onChange={(e) => setBookingDetails({ ...bookingDetails, checkOut: e.target.value })} />
                </div>
              </div>

              <p className="font-semibold">Nights: {calculateNights()} · Total: ₹{totalAmount(selectedHotel, bookingDetails.guests).toLocaleString()}</p>
              <div className="flex gap-2 pt-2">
                <Button className="flex-1" onClick={confirmBooking}>Confirm Booking</Button>
                <Button variant="outline" className="flex-1" onClick={() => setSelectedHotel(null)}>Cancel</Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* Success + Review Dialog */}
      <Dialog open={showSuccess}>
        <DialogHeader>
          <DialogTitle>Booking Confirmed 🎉</DialogTitle>
        </DialogHeader>
        <DialogContent>
          <p className="mb-2">Your booking at <strong>{getHotelObject(activeBooking)?.name}</strong> for {bookingDetails.guests} guest(s) is confirmed.</p>
          <p className="mb-2">Check-in: {bookingDetails.checkIn || "-"} · Check-out: {bookingDetails.checkOut || "-"}</p>
          <p className="mb-2">Nights: {calculateNights()}</p>
          <p className="mb-4">Total Paid: ₹{totalAmount(activeBooking, bookingDetails.guests).toLocaleString()}</p>

          <h4 className="font-semibold">Leave a review</h4>
          <Textarea placeholder="Write your review..." value={review} onChange={(e) => setReview(e.target.value)} />
          <div className="flex gap-2 my-2">
            {[1,2,3,4,5].map(s => (
              <button key={s} onClick={() => setRating(s)} className={`text-2xl ${rating >= s ? 'text-yellow-500' : 'text-gray-300'}`}>★</button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button onClick={submitReview}>Submit Review & Close</Button>
            <Button variant="outline" onClick={() => { setShowSuccess(false); setActiveBooking(null); }}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-4">What Guests Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {websiteReviews.map((t, i) => (
            <Card key={i} className="p-4">
              <p className="italic">“{t.review}”</p>
              <p className="text-yellow-500">⭐ {t.rating}</p>
              <p className="mt-2">- {t.name}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold">Royal Stays India</h3>
              <p>✉️ contact@royalstaysindia.com · ☎️ +91 98765 43210</p>
              <p>© {new Date().getFullYear()} Royal Stays India</p>
            </div>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:underline">Home</a>
              <a href="#" className="hover:underline">About</a>
              <a href="#" className="hover:underline">Contact</a>
              <a href="#" className="hover:underline">Bookings</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

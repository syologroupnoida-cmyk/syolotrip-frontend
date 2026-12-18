import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpDown,
  BedDouble,
  ChevronDown,
  Facebook,
  Instagram,
  Clock,
  Mail,
  Menu,
  MapPin,
  Phone,
  Plane,
  Search,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react';
import type { ScreenType } from '@/components/navigation/Header';
import {
  getActiveCouponsApi,
  searchFlightsApi,
  searchHotelsApi,
  searchPackagesApi,
  type FlightApiResponse,
  type HotelApiResponse,
  type PackageApiResponse,
  type UserProfile,
  type MyBizContext,
} from '@/services/api';

interface ReferenceHeaderProps {
  activeScreen: ScreenType;
  setActiveScreen: (screen: ScreenType) => void;
  user?: UserProfile | null;
  bizContext?: MyBizContext | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const ReferenceHeader: React.FC<ReferenceHeaderProps> = ({
  activeScreen,
  setActiveScreen,
  user,
  onOpenAuth,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: Array<[string, ScreenType]> = [
    ['Flights', 'flights'],
    ['Hotels', 'hotels'],
    ['Trains', 'trains'],
    ['Buses', 'buses'],
    ['Cabs', 'cabs'],
    ['Packages', 'packages'],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[78px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.08)]">
      <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between px-4 lg:px-6">
        <button
          type="button"
          onClick={() => setActiveScreen('explore')}
          className="flex items-center gap-2"
          aria-label="Go to Syolo Trips home"
        >
          <img src="/assets/syolo-trips-emblem.png" alt="" className="h-12 w-12 object-contain" />
          <div className="hidden text-left sm:block">
            <div className="text-[22px] font-black leading-none tracking-tight">
              <span className="text-[#00aeef]">Syolo</span>{' '}
              <span className="text-[#f59e0b]">Trips</span>
            </div>
            <div className="mt-1 text-[8px] font-extrabold uppercase tracking-[0.22em] text-slate-400">
              Explore Beyond
            </div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map(([label, screen]) => (
            <button
              key={screen}
              type="button"
              onClick={() => setActiveScreen(screen)}
              className={`rounded-lg px-3 py-2 text-[13px] font-bold transition ${
                activeScreen === screen
                  ? 'bg-[#eaf8fb] text-[#008eaa]'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-[#008eaa]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-2 text-[#1e293b] md:flex">
            <Phone className="h-4 w-4 text-[#00b7bd]" />
            <div className="text-left">
              <div className="text-[9px] font-bold uppercase text-slate-400">24/7 Support</div>
              <a href="tel:+919876543210" className="text-[13px] font-extrabold">+91 98765 43210</a>
            </div>
          </div>
          {user ? (
            <button
              type="button"
              onClick={onLogout}
              className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 sm:block"
            >
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 sm:block"
            >
              Sign In
            </button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-800"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-[78px] border-t border-slate-100 bg-white p-4 shadow-xl lg:hidden">
          <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-2">
            {navItems.map(([label, screen]) => (
              <button
                key={screen}
                type="button"
                onClick={() => {
                  setActiveScreen(screen);
                  setMenuOpen(false);
                }}
                className="rounded-lg border border-slate-200 px-3 py-3 text-left text-sm font-bold text-slate-700"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export const ReferenceHome: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'flights' | 'hotels'>('flights');
  const [tripType, setTripType] = useState<'round' | 'oneway'>('oneway');
  const [hasReturn, setHasReturn] = useState(false);
  const [from, setFrom] = useState('New Delhi');
  const [to, setTo] = useState('Mumbai');
  const [hotelCity, setHotelCity] = useState('Goa');
  const [packages, setPackages] = useState<PackageApiResponse[]>([]);
  const [hotels, setHotels] = useState<HotelApiResponse[]>([]);
  const [flights, setFlights] = useState<FlightApiResponse[]>([]);
  const [coupons, setCoupons] = useState<any[]>([]);

  useEffect(() => {
    Promise.allSettled([
      searchPackagesApi({ limit: 8, status: 'APPROVED' }),
      searchHotelsApi({ featured_only: true }),
      searchFlightsApi(),
      getActiveCouponsApi(),
    ]).then(([packageResult, hotelResult, flightResult, couponResult]) => {
      if (packageResult.status === 'fulfilled') setPackages(packageResult.value.slice(0, 8));
      if (hotelResult.status === 'fulfilled') setHotels(hotelResult.value.slice(0, 8));
      if (flightResult.status === 'fulfilled') setFlights(flightResult.value.slice(0, 8));
      if (couponResult.status === 'fulfilled') setCoupons(couponResult.value.slice(0, 8));
    });
  }, []);

  const search = () => {
    if (mode === 'flights') {
      const params = new URLSearchParams({ fromCity: from, toCity: to });
      navigate(`/flights?${params.toString()}`);
    } else {
      navigate(`/hotels?city=${encodeURIComponent(hotelCity)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      <main className="bg-[#42b8b7] pb-16 pt-[78px] md:pb-20">
        <div className="mx-auto max-w-[1080px] px-4 pt-8 sm:px-6 md:pt-12">
          <div className="mb-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMode('flights')}
              className={`flex h-[62px] items-center gap-3 rounded-2xl px-7 text-lg font-black transition ${
                mode === 'flights'
                  ? 'bg-white text-[#f1644a]'
                  : 'bg-[#087a90] text-white'
              }`}
            >
              <Plane className="h-7 w-7 fill-current" />
              Find Flights
            </button>
            <button
              type="button"
              onClick={() => setMode('hotels')}
              className={`relative flex h-[62px] items-center gap-3 rounded-2xl px-7 text-lg font-black transition ${
                mode === 'hotels'
                  ? 'bg-white text-[#087a90]'
                  : 'bg-[#087a90] text-white'
              }`}
            >
              <BedDouble className="h-7 w-7" />
              Hotels
              <span className="absolute -right-1 -top-5 rounded bg-[#f0a51a] px-2 py-1 text-[9px] text-white">NEW</span>
            </button>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[44%_56%]">
          <section className="relative rounded-2xl bg-white p-5 shadow-[0_14px_35px_rgba(15,70,75,0.12)] sm:p-7">
            <span className="absolute right-4 top-4 hidden rounded-full bg-[#22c55e] px-4 py-2 text-xs font-black text-white sm:block">
              SALE IS LIVE
            </span>

            {mode === 'flights' ? (
              <>
                <div className="mb-5 flex gap-3 pt-2 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => { setTripType('round'); setHasReturn(true); }}
                    className={`flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-bold ${
                      tripType === 'round' ? 'border-[#20a9a7] text-slate-800' : 'border-slate-300 text-slate-600'
                    }`}
                  >
                    <span className={`h-4 w-4 rounded-full border ${tripType === 'round' ? 'border-[5px] border-[#20a9a7]' : 'border-slate-400'}`} />
                    Round Trip
                  </button>
                  <button
                    type="button"
                    onClick={() => { setTripType('oneway'); setHasReturn(false); }}
                    className={`flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-bold ${
                      tripType === 'oneway' ? 'border-[#20a9a7] text-slate-800' : 'border-slate-300 text-slate-600'
                    }`}
                  >
                    <span className={`h-4 w-4 rounded-full border ${tripType === 'oneway' ? 'border-[5px] border-[#20a9a7]' : 'border-slate-400'}`} />
                    One Way
                  </button>
                </div>

                <div className="relative grid gap-3">
                  <label className="flex h-[72px] items-center rounded-2xl border border-slate-300 px-5">
                    <Plane className="mr-4 h-6 w-6 fill-slate-500 text-slate-500" />
                    <div className="w-full">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">From</div>
                      <input value={from} onChange={(e) => setFrom(e.target.value)} className="w-full text-xl font-extrabold outline-none" />
                    </div>
                  </label>
                  <button
                    type="button"
                    onClick={() => setTo((current) => { const previous = from; setFrom(current); return previous; })}
                    className="absolute right-5 top-[52px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#20b8b1] text-white shadow"
                    aria-label="Swap airports"
                  >
                    <ArrowUpDown className="h-5 w-5" />
                  </button>
                  <label className="flex h-[72px] items-center rounded-2xl border border-slate-300 px-5">
                    <Plane className="mr-4 h-6 w-6 -rotate-12 fill-slate-500 text-slate-500" />
                    <div className="w-full">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">To</div>
                      <input value={to} onChange={(e) => setTo(e.target.value)} className="w-full text-xl font-extrabold outline-none" />
                    </div>
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <label className="h-[72px] rounded-2xl border border-slate-300 px-3 pt-3">
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-[#20a9a7]">Depart Date</span>
                    <input type="date" defaultValue="2026-12-18" className="mt-1 w-full text-xs font-bold outline-none" />
                  </label>
                  <button
                    type="button"
                    onClick={() => { setTripType('round'); setHasReturn(true); }}
                    className={`h-[72px] rounded-2xl border border-slate-300 px-3 text-left ${
                      hasReturn ? '' : 'border-dashed'
                    }`}
                  >
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-[#20a9a7]">
                      {hasReturn ? 'Return Date' : 'Add Return Date'}
                    </span>
                    {hasReturn && <input type="date" defaultValue="2026-12-25" className="mt-1 w-full text-xs font-bold outline-none" />}
                  </button>
                  <button type="button" className="h-[72px] rounded-2xl border border-slate-300 px-3 text-left">
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-[#20a9a7]">Travellers &amp; Cabin</span>
                    <span className="mt-1 block text-sm font-extrabold text-slate-800">1 Traveller, Economy</span>
                  </button>
                  <button type="button" onClick={search} className="h-[72px] rounded-2xl bg-gradient-to-r from-[#f5a32b] to-[#f06a64] px-3 text-lg font-black text-white shadow-md">
                    <span className="flex items-center justify-center gap-2"><Search className="h-5 w-5" />Search</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="grid gap-3 pt-10">
                <label className="h-[72px] rounded-2xl border border-slate-300 px-5 pt-3">
                  <span className="block text-[11px] font-bold uppercase text-slate-400">City / Hotel</span>
                  <input value={hotelCity} onChange={(e) => setHotelCity(e.target.value)} className="mt-1 w-full text-lg font-extrabold outline-none" />
                </label>
                <div className="grid grid-cols-[1fr_1fr_72px] overflow-hidden rounded-2xl border border-slate-300">
                  <label className="h-[72px] border-r border-slate-300 px-4 pt-3">
                    <span className="block text-[11px] font-bold uppercase text-[#20a9a7]">Check-in</span>
                    <div className="mt-1 text-sm font-extrabold">19/12/2026</div>
                  </label>
                  <label className="h-[72px] border-r border-slate-300 px-4 pt-3">
                    <span className="block text-[11px] font-bold uppercase text-[#20a9a7]">Check-out</span>
                    <div className="mt-1 text-sm font-extrabold">20/12/2026</div>
                  </label>
                  <div className="h-[72px] px-2 pt-3 text-center">
                    <span className="block text-[10px] font-bold uppercase text-slate-400">Nights</span>
                    <div className="mt-1 text-sm font-extrabold">1</div>
                  </div>
                </div>
                <div className="grid grid-cols-[1fr_160px] gap-3">
                  <label className="h-[72px] rounded-2xl border border-slate-300 px-5 pt-3">
                    <span className="block text-[11px] font-bold uppercase text-slate-400">Rooms &amp; Guests</span>
                    <div className="mt-1 text-sm font-extrabold">1 Room, 2 Adults</div>
                  </label>
                  <button type="button" onClick={search} className="h-[72px] rounded-2xl bg-gradient-to-r from-[#20c6b7] to-[#08a8a1] text-xl font-black text-white">
                    Search
                  </button>
                </div>
              </div>
            )}
          </section>

          <button
            type="button"
            onClick={() => navigate(mode === 'hotels' ? '/hotels' : '/packages')}
            className="group relative min-h-[330px] overflow-hidden rounded-2xl border-4 border-white/70 bg-[#eef5fb] text-left shadow-[0_14px_35px_rgba(15,70,75,0.12)] lg:min-h-0"
            aria-label={mode === 'hotels' ? 'Explore hotel deals' : 'Explore Christmas and New Year flight deals'}
          >
            <img
              src={
                mode === 'hotels'
                  ? 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85'
                  : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85'
              }
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <div className={`absolute inset-0 ${mode === 'hotels' ? 'bg-gradient-to-r from-white via-white/80 to-white/5' : 'bg-gradient-to-r from-white via-white/90 to-sky-100/20'}`} />
            {mode === 'hotels' ? (
              <div className="relative flex h-full flex-col justify-center px-7 py-8 sm:px-10">
                <h2 className="max-w-[390px] text-3xl font-black leading-[1.05] text-slate-900 sm:text-4xl">
                  Travel Smarter,
                  <span className="mt-1 block font-serif text-4xl italic text-[#20c6b7] sm:text-5xl">Stay Better</span>
                </h2>
                <div className="mt-5 flex items-end gap-2">
                  <div className="text-xs font-black uppercase leading-4 text-slate-800">
                    <div>Save</div>
                    <div>upto</div>
                  </div>
                  <div className="text-5xl font-black leading-none text-slate-900">
                    ₹5000
                  </div>
                </div>
                <p className="mt-2 text-sm font-black text-slate-800">on your First Hotel Booking</p>
                <span className="mt-5 w-fit rounded-lg border-2 border-slate-700 px-5 py-2 text-sm font-black text-slate-800 transition group-hover:bg-slate-800 group-hover:text-white">
                  Book Now
                </span>
              </div>
            ) : (
              <div className="relative flex h-full flex-col justify-center px-7 py-8 sm:px-10">
                <p className="font-serif text-xl italic text-[#20a9a7] sm:text-2xl">Your</p>
                <h2 className="max-w-[360px] text-4xl font-black leading-[0.95] text-[#f1644a] sm:text-5xl">
                  Christmas <span className="text-[#087a90]">&amp; New Year</span>
                </h2>
                <p className="mt-2 max-w-[280px] font-serif text-xl italic text-[#087a90]">Flight deals are here!</p>
                <div className="mt-5 flex items-center gap-4">
                  <div className="text-5xl font-black text-[#f1644a]">40<span className="text-3xl">%</span></div>
                  <div className="border-l-2 border-slate-400 pl-4 text-xs font-black uppercase leading-5 text-slate-800">
                    <div>On all flight</div>
                    <div>ticket bookings</div>
                  </div>
                </div>
                <span className="mt-5 w-fit rounded-lg border-2 border-[#087a90] px-5 py-2 text-sm font-black text-[#087a90] transition group-hover:bg-[#087a90] group-hover:text-white">
                  Book Now
                </span>
              </div>
            )}
          </button>
          </div>

          <section className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ['Fast Booking', 'Book quickly with competitive fares and a seamless checkout.'],
              ['Exciting Deals', 'Discover exclusive fares and limited-time travel offers.'],
              ['24/7 Support', 'Get help from our travel specialists whenever you need it.'],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-2xl bg-white/95 px-6 py-5 text-slate-800 shadow-sm">
                <h2 className="text-sm font-black uppercase text-[#087a90]">{title}</h2>
                <p className="mt-2 text-xs leading-5 text-slate-500">{copy}</p>
              </div>
            ))}
          </section>

          <section className="mt-6 rounded-2xl bg-white p-3 shadow-sm">
            <div className="grid grid-cols-5 gap-1 md:grid-cols-10">
              {[
                ['Flights', 'flights', '✈'],
                ['Hotels', 'hotels', '▤'],
                ['Villas', 'hotels', '⌂'],
                ['Packages', 'packages', '☀'],
                ['Trains', 'trains', '▰'],
                ['Buses', 'buses', '▣'],
                ['Cabs', 'cabs', '◆'],
                ['Tours', 'packages', '◆'],
                ['Visa', 'packages', '▭'],
                ['Insurance', 'packages', '◉'],
              ].map(([label, route, icon]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => navigate(`/${route}`)}
                  className="flex min-h-[68px] flex-col items-center justify-center rounded-xl px-1 text-[10px] font-black text-slate-600 transition hover:bg-[#eef8f8] hover:text-[#087a90]"
                >
                  <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#eef8f8] text-lg text-[#087a90]">{icon}</span>
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-[#20a9a7]">Limited-time deals</p>
              <h2 className="text-2xl font-black text-slate-900 md:text-3xl">Exciting Offers</h2>
            </div>
            <button type="button" onClick={() => navigate('/flights')} className="text-sm font-black text-[#087a90] hover:underline">
              View all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5">
            {[
              { city: 'Bangkok', price: '7,000', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=500&q=80' },
              { city: 'Dubai', price: '11,000', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=500&q=80' },
              { city: 'Hong Kong', price: '13,000', image: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=500&q=80' },
              { city: 'Delhi', price: '2,200', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=500&q=80' },
              { city: 'Srinagar', price: '2,400', image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=500&q=80' },
            ].map((offer) => (
              <button
                key={offer.city}
                type="button"
                onClick={() => navigate(`/flights?toCity=${encodeURIComponent(offer.city)}`)}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
              >
                <div className="relative h-32 overflow-hidden md:h-40">
                  <img src={offer.image} alt={offer.city} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="text-sm font-bold">Flights to</p>
                    <p className="text-xl font-black">{offer.city}</p>
                  </div>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Starting from</p>
                  <p className="text-lg font-black text-[#087a90]">₹ {offer.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa] py-12 md:py-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="mb-6">
            <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-[#20a9a7]">Handpicked stays</p>
            <h2 className="text-2xl font-black text-slate-900 md:text-3xl">Exclusive Hotel Deals</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {(hotels.length
              ? hotels
              : [
                  { id: 'goa', name: 'Beachfront Resort Goa', city: 'Goa', starting_price: 4800, star_rating: 5, guest_rating: 4.8, featured_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=80' },
                  { id: 'dubai', name: 'Luxury Stay Dubai', city: 'Dubai', starting_price: 7200, star_rating: 5, guest_rating: 4.7, featured_image: 'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=700&q=80' },
                  { id: 'bali', name: 'Private Villa Bali', city: 'Bali', starting_price: 5600, star_rating: 4, guest_rating: 4.6, featured_image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80' },
                  { id: 'paris', name: 'Boutique Hotel Paris', city: 'Paris', starting_price: 8900, star_rating: 5, guest_rating: 4.9, featured_image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80' },
                ] as HotelApiResponse[]
            ).slice(0, 4).map((hotel) => (
              <button
                key={hotel.id}
                type="button"
                onClick={() => navigate(`/hotels?city=${encodeURIComponent(hotel.city)}`)}
                className="group overflow-hidden rounded-2xl bg-white text-left shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
              >
                <div className="h-44 overflow-hidden">
                  <img src={hotel.featured_image} alt={hotel.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#20a9a7]">{hotel.city}</span>
                    <span className="rounded bg-amber-50 px-2 py-1 text-xs font-black text-amber-700">★ {hotel.guest_rating || 4.5}</span>
                  </div>
                  <h3 className="line-clamp-1 text-base font-black text-slate-900">{hotel.name}</h3>
                  <p className="mt-3 text-xs text-slate-400">Starting from</p>
                  <p className="text-lg font-black text-[#087a90]">₹ {Number(hotel.starting_price || 0).toLocaleString('en-IN')} <span className="text-xs font-medium text-slate-400">/ night</span></p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-[#20a9a7]">Curated escapes</p>
              <h2 className="text-2xl font-black text-slate-900 md:text-3xl">Popular Holiday Packages</h2>
            </div>
            <button type="button" onClick={() => navigate('/packages')} className="text-sm font-black text-[#087a90] hover:underline">View all</button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {(packages.length
              ? packages
              : [
                  { id: 'kashmir', title: 'Kashmir Paradise', destination: 'Kashmir', duration_days: 5, duration_nights: 4, price_per_person: 24999, featured_image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=700&q=80' },
                  { id: 'goa', title: 'Goa Coastal Bliss', destination: 'Goa', duration_days: 4, duration_nights: 3, price_per_person: 18999, featured_image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=80' },
                  { id: 'kerala', title: 'Kerala Backwaters', destination: 'Kerala', duration_days: 6, duration_nights: 5, price_per_person: 27999, featured_image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=80' },
                ] as PackageApiResponse[]
            ).slice(0, 6).map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => navigate(`/packages?destination=${encodeURIComponent(pkg.destination)}`)}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={pkg.featured_image} alt={pkg.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#22c55e] px-3 py-1 text-[10px] font-black uppercase text-white">
                    {pkg.duration_days}D / {pkg.duration_nights}N
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#20a9a7]">{pkg.destination}</p>
                  <h3 className="mt-1 text-lg font-black text-slate-900">{pkg.title}</h3>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] uppercase text-slate-400">Starting price</p>
                      <p className="text-xl font-black text-[#087a90]">₹ {Number(pkg.price_per_person || 0).toLocaleString('en-IN')}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-black text-slate-700">View Package</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {(coupons.length > 0 || flights.length > 0) && (
        <section className="bg-[#eef8f8] py-12 md:py-16">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="mb-6">
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-[#20a9a7]">More ways to save</p>
              <h2 className="text-2xl font-black text-slate-900 md:text-3xl">Exclusive Deals</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {(coupons.length ? coupons : flights).slice(0, 3).map((item: any, index: number) => (
                <div key={item.id || item.code || index} className="flex items-center justify-between rounded-2xl border border-white bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <div>
                    <p className="text-xs font-bold uppercase text-[#20a9a7]">{coupons.length ? (item.service_type || 'All Services') : `${item.origin?.city || ''} to ${item.destination?.city || ''}`}</p>
                    <h3 className="mt-1 text-lg font-black text-slate-900">{coupons.length ? (item.title || item.name || item.code) : item.airline}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {coupons.length
                        ? (item.description || `Use code ${item.code}`)
                        : `From ₹ ${Number(item.total_price || item.base_fare || 0).toLocaleString('en-IN')}`}
                    </p>
                  </div>
                  {coupons.length ? (
                    <button type="button" onClick={() => navigator.clipboard?.writeText(item.code)} className="rounded-lg bg-[#087a90] px-3 py-2 text-xs font-black text-white">
                      {item.code || 'COPY'}
                    </button>
                  ) : (
                    <button type="button" onClick={() => navigate('/flights')} className="rounded-lg bg-[#087a90] px-3 py-2 text-xs font-black text-white">View</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-12 md:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <div className="mb-6">
            <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-[#20a9a7]">Popular routes</p>
            <h2 className="text-2xl font-black text-slate-900 md:text-3xl">Top Flight & Travel Destinations</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-black text-slate-800">Popular Domestic Destinations</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'New Delhi to Goa', 'New Delhi to Mumbai', 'New Delhi to Bengaluru',
                  'New Delhi to Ahmedabad', 'New Delhi to Pune', 'New Delhi to Kolkata',
                  'Mumbai to Goa', 'Mumbai to Delhi', 'Mumbai to Bengaluru',
                  'Bengaluru to Mumbai', 'Bengaluru to Goa', 'Bengaluru to Delhi',
                  'Chennai to Mumbai', 'Hyderabad to Mumbai', 'Kolkata to Delhi',
                  'Goa to Mumbai', 'Goa to Delhi', 'Lucknow to Mumbai',
                  'Patna to Delhi', 'Guwahati to Delhi', 'Varanasi to Mumbai',
                ].map((route) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => navigate('/flights')}
                    className="rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-[#20a9a7] hover:bg-[#eef8f8] hover:text-[#087a90]"
                  >
                    {route} flights
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-black text-slate-800">Popular International Destinations</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'New Delhi to Dubai', 'New Delhi to Bangkok', 'New Delhi to Kathmandu',
                  'New Delhi to Kuwait', 'New Delhi to Riyadh', 'New Delhi to Abu Dhabi',
                  'New Delhi to Singapore', 'New Delhi to Sharjah', 'New Delhi to Doha',
                  'Mumbai to Dubai', 'Mumbai to Bangkok', 'Mumbai to Abu Dhabi',
                  'Mumbai to Singapore', 'Kolkata to Bangkok', 'Dubai to Mumbai',
                  'Dubai to Delhi', 'Dubai to Ahmedabad', 'Hyderabad to Dubai',
                  'Chennai to Singapore', 'Lucknow to Dubai', 'Kathmandu to Delhi',
                  'Cochin to Dubai', 'Amritsar to Dubai', 'Kozhikode to Dubai',
                ].map((route) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => navigate('/flights')}
                    className="rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-[#20a9a7] hover:bg-[#eef8f8] hover:text-[#087a90]"
                  >
                    {route} flights
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ReferenceFooter: React.FC = () => (
  <footer className="w-full bg-[#101827] text-white">
    <div className="mx-auto max-w-[1500px] px-6 py-12 sm:px-8 lg:px-10">
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1.15fr_0.85fr_1fr_1.05fr]">
        <div>
          <button type="button" onClick={() => window.location.assign('/')} className="flex items-center gap-2 text-left">
            <img src="/assets/syolo-trips-emblem.png" alt="Syolo Trips" className="h-[70px] w-[65px] object-contain" />
            <div>
              <h2 className="text-[22px] font-black leading-7 tracking-tight">
                <span className="text-[#00aeef]">SYOLO</span> <span className="text-[#ff9900]">TRIP</span>
              </h2>
              <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[2px] text-[#00aeef]">Explore Beyond!</p>
            </div>
          </button>
          <p className="mt-5 text-[14px] font-semibold leading-6 text-[#ffae00]">
            Travel with confidence.<br />Plan your journey with verified experts.
          </p>
          <button type="button" onClick={() => window.location.assign('/packages')} className="mt-5 rounded-full bg-[#f5a000] px-5 py-2.5 text-[14px] font-bold text-black transition hover:bg-[#ffb51b]">
            Plan My Trip
          </button>
        </div>

        <div>
          <h3 className="mb-5 text-[16px] font-bold text-white">Important Links</h3>
          {[
            ['About SyoloTrip', '/'],
            ['Travel FAQs', '/'],
            ['Responsible Travel', '/'],
            ['Terms and Conditions', '/'],
            ['Privacy Policy', '/'],
            ['Pricing', '/'],
            ['Contact Us', '/'],
          ].map(([label, url]) => (
            <a key={label} href={url} className="block py-1.5 text-[14px] leading-6 text-slate-300 hover:text-[#ffae00]">› {label}</a>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-[16px] font-bold text-white">Explore SyoloTrip</h3>
          {[
            ['Package', '/packages'],
            ['Hotel', '/hotels'],
            ['Destination', '/'],
            ['Honeymoon Getaways', '/packages'],
            ['Family Holidays', '/packages'],
            ['Weekend Getaways', '/packages'],
            ['Group & Corporate Travel', '/business'],
            ['Blog', '/'],
            ['Partner With Us', '/partner/register'],
          ].map(([label, url]) => (
            <a key={label} href={url} className="block py-1.5 text-[14px] leading-6 text-slate-300 hover:text-[#ffae00]">› {label}</a>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-[16px] font-bold text-white">India Tours</h3>
          {['Kerala', 'Himachal', 'Kashmir', 'Andaman', 'Sikkim', 'Uttarakhand', 'Goa', 'Rajasthan', 'Darjeeling'].map((place) => (
            <a key={place} href="/packages" className="block py-1.5 text-[14px] leading-6 text-slate-300 hover:text-[#ffae00]">› {place}</a>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-[16px] font-bold text-white">International Tours</h3>
          {['Singapore', 'Thailand', 'Sri Lanka', 'Vietnam', 'Bali', 'Dubai', 'Malaysia', 'Nepal', 'Turkey'].map((place) => (
            <a key={place} href="/packages" className="block py-1.5 text-[14px] leading-6 text-slate-300 hover:text-[#ffae00]">› {place}</a>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-[16px] font-bold text-white">Contact Us</h3>
          <div className="space-y-4">
            <a href="mailto:support@ssjourney.com" className="flex items-start gap-2.5 text-[14px] text-slate-300 hover:text-[#ffae00]"><Mail className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" /><span className="break-all">support@ssjourney.com</span></a>
            <a href="tel:+919876543210" className="flex items-start gap-2.5 text-[14px] text-slate-300 hover:text-[#ffae00]"><Phone className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" /><span>+91 98765 43210</span></a>
            <div className="flex items-start gap-2.5 text-[14px] text-slate-300"><Clock className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" /><span>24/7 Travel Support</span></div>
            <div className="flex items-start gap-2.5 text-[14px] text-slate-300"><MapPin className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" /><span>Mumbai &amp; Delhi, India</span></div>
          </div>
          <div className="mt-6 flex items-center gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, index) => (
              <a key={index} href={index === 0 ? 'https://instagram.com' : index === 1 ? 'https://facebook.com' : 'https://x.com'} target="_blank" rel="noreferrer" aria-label="Social link" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-blue-600">
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
        <p className="text-[13px] text-slate-400">© {new Date().getFullYear()} Syolo Trips. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-[13px]">
          <span className="text-slate-400">100% Verified Travel Platform</span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center gap-2 font-semibold text-blue-500"><ShieldCheck className="h-4 w-4 text-amber-400" />Secure Transactions</span>
        </div>
      </div>
    </div>
  </footer>
);

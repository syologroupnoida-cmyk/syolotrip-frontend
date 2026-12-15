// import React from 'react';
// import { Instagram, Facebook, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

// interface FooterProps {
//   onNavigate?: (screen: any) => void;
// }

// export const Footer: React.FC<FooterProps> = () => {
//   return (
//     <footer className="bg-[#071426] text-gray-300 mt-20 border-t border-white/10 select-none">
//       <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-8">
          
//           {/* ── 1. LOGO & BRANDING ── */}
//           <div className="flex items-center space-x-3.5">
//             <img 
//               src="/assets/syolo-trips-emblem.png" 
//               alt="Syolo Trips" 
//               className="h-12 w-auto object-contain drop-shadow" 
//             />
//             <div>
//               <div className="flex items-center space-x-1.5 leading-none">
//                 <h3 className="text-2xl font-black text-white tracking-tight leading-none">
//                   <span className="text-[#00aeef]">SYOLO</span>{' '}
//                   <span className="text-[#ff9900]">TRIPS</span>
//                 </h3>
//               </div>
//               <p className="text-[11px] text-[#00aeef] font-bold tracking-wider mt-1 uppercase">
//                 Explore Beyond!
//               </p>
//             </div>
//           </div>

//           {/* ── 2. CONTACT INFORMATION ── */}
//           <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-300">
//             <a 
//               href="tel:+919876543210" 
//               className="flex items-center gap-2 hover:text-[#008cff] transition-colors group"
//             >
//               <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#008cff] group-hover:bg-[#008cff] group-hover:text-white transition-all">
//                 <Phone className="w-4 h-4" />
//               </div>
//               <div>
//                 <span className="block text-[10px] text-gray-400 font-semibold uppercase">Call 24/7</span>
//                 <span className="font-bold text-white group-hover:text-[#008cff]">+91 98765 43210</span>
//               </div>
//             </a>

//             <a 
//               href="mailto:support@ssjourney.com" 
//               className="flex items-center gap-2 hover:text-[#008cff] transition-colors group"
//             >
//               <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#008cff] group-hover:bg-[#008cff] group-hover:text-white transition-all">
//                 <Mail className="w-4 h-4" />
//               </div>
//               <div>
//                 <span className="block text-[10px] text-gray-400 font-semibold uppercase">Email Us</span>
//                 <span className="font-bold text-white group-hover:text-[#008cff]">support@ssjourney.com</span>
//               </div>
//             </a>

//             <div className="flex items-center gap-2">
//               <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#f28c1c]">
//                 <MapPin className="w-4 h-4" />
//               </div>
//               <div>
//                 <span className="block text-[10px] text-gray-400 font-semibold uppercase">Headquarters</span>
//                 <span className="font-bold text-white">Mumbai &amp; Delhi, India</span>
//               </div>
//             </div>
//           </div>

//           {/* ── 3. SOCIAL MEDIA (INSTA, FB, X) ── */}
//           <div className="flex items-center space-x-3">
//             {/* Instagram */}
//             <a
//               href="https://instagram.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Instagram"
//               className="w-10 h-10 rounded-full bg-white/5 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 border border-white/10 text-white/90 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
//             >
//               <Instagram className="w-5 h-5" />
//             </a>

//             {/* Facebook */}
//             <a
//               href="https://facebook.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Facebook"
//               className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#1877F2] border border-white/10 text-white/90 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
//             >
//               <Facebook className="w-5 h-5" />
//             </a>

//             {/* X (formerly Twitter) */}
//             <a
//               href="https://x.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="X (formerly Twitter)"
//               className="w-10 h-10 rounded-full bg-white/5 hover:bg-black hover:border-white/40 border border-white/10 text-white/90 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
//             >
//               {/* Official X Logo SVG */}
//               <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
//                 <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//               </svg>
//             </a>
//           </div>

//         </div>

//         {/* ── 4. COPYRIGHT ── */}
//         <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-2 text-center sm:text-left">
//           <p>© {new Date().getFullYear()} Syolo Trips. All rights reserved.</p>
//           <div className="flex items-center gap-3 text-gray-400">
//             <span>100% Verified Travel Platform</span>
//             <span>•</span>
//             <span className="text-[#008cff] font-semibold flex items-center gap-1.5">
//               <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
//               <span>Secure Transactions</span>
//             </span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;




import React from "react";
import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
} from "lucide-react";

interface FooterProps {
  onNavigate?: (screen: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const linkClass =
    "block text-[14px] leading-6 text-slate-300 hover:text-[#ffae00] transition-colors";

  const indiaTours = [
    "Kerala",
    "Himachal",
    "Kashmir",
    "Andaman",
    "Sikkim",
    "Uttarakhand",
    "Goa",
    "Rajasthan",
    "Darjeeling",
  ];

  const internationalTours = [
    "Singapore",
    "Thailand",
    "Sri Lanka",
    "Vietnam",
    "Bali",
    "Dubai",
    "Malaysia",
    "Nepal",
    "Turkey",
  ];

  const exploreLinks = [
    ["Package", "packages"],
    ["Hotel", "hotels"],
    ["Destination", "explore"],
    ["Honeymoon Getaways", "packages"],
    ["Family Holidays", "packages"],
    ["Weekend Getaways", "packages"],
    ["Group & Corporate Travel", "business"],
    ["Blog", "blog"],
    ["Partner With Us", "vendor-register"],
  ];

  const importantLinks = [
    ["About SyoloTrip", "about"],
    ["Travel FAQs", "faqs"],
    ["Responsible Travel", "responsible-travel"],
    ["Terms and Conditions", "terms"],
    ["Privacy Policy", "privacy"],
    ["Pricing", "pricing"],
    ["Contact Us", "contact"],
  ];

  const navigate = (screen: string) => {
    onNavigate?.(screen);
  };

  const destinationUrl = (place: string) =>
    `/destinations/${place.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <footer className="w-full bg-[#101827] text-white">

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-[1500px] px-6 sm:px-8 lg:px-10 pt-12 pb-10">

        {/* SIX SEPARATE COLUMNS */}
        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-[1.3fr_1fr_1.15fr_0.85fr_1fr_1.05fr]
          gap-x-8
          gap-y-10
        ">

          {/* COLUMN 1: BRAND */}
          <div className="flex flex-col items-start">

            <button
              type="button"
              onClick={() => navigate("explore")}
              className="flex items-center gap-2 text-left"
            >
              <img
                src="/assets/syolo-trips-emblem.png"
                alt="Syolo Trips"
                className="h-[70px] w-[65px] object-contain"
              />

              <div>
                <h2 className="text-[22px] font-black tracking-tight leading-7 whitespace-nowrap">
                  <span className="text-[#00aeef]">SYOLO</span>{" "}
                  <span className="text-[#ff9900]">TRIP</span>
                </h2>

                <p className="mt-1 text-[10px] font-extrabold tracking-[2px] uppercase text-[#00aeef]">
                  Explore Beyond!
                </p>
              </div>
            </button>

            <p className="mt-5 text-[14px] leading-6 font-semibold text-[#ffae00]">
              Travel with confidence.
              <br />
              Plan your journey with verified experts.
            </p>

            <button
              type="button"
              onClick={() => navigate("packages")}
              className="
                mt-5 rounded-full
                bg-[#f5a000]
                px-5 py-2.5
                text-[14px] font-bold text-black
                hover:bg-[#ffb51b]
                transition-all duration-200
              "
            >
              Plan My Trip
            </button>
          </div>

          {/* COLUMN 2: IMPORTANT LINKS */}
          <div>
            <h3 className="mb-5 text-[16px] font-bold text-white">
              Important Links
            </h3>

            <ul className="space-y-2.5">
              {importantLinks.map(([label, route]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => navigate(route)}
                    className={`${linkClass} text-left`}
                  >
                    › {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: EXPLORE SYOLOTRIP */}
          <div>
            <h3 className="mb-5 text-[16px] font-bold text-white">
              Explore SyoloTrip
            </h3>

            <ul className="space-y-2.5">
              {exploreLinks.map(([label, route]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => navigate(route)}
                    className={`${linkClass} text-left`}
                  >
                    › {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: INDIA TOURS */}
          <div>
            <h3 className="mb-5 text-[16px] font-bold text-white">
              India Tours
            </h3>

            <ul className="space-y-2.5">
              {indiaTours.map((place) => (
                <li key={place}>
                  <a
                    href={destinationUrl(place)}
                    className={linkClass}
                  >
                    › {place}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 5: INTERNATIONAL TOURS */}
          <div>
            <h3 className="mb-5 text-[16px] font-bold text-white">
              International Tours
            </h3>

            <ul className="space-y-2.5">
              {internationalTours.map((place) => (
                <li key={place}>
                  <a
                    href={destinationUrl(place)}
                    className={linkClass}
                  >
                    › {place}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 6: CONTACT US */}
          <div>
            <h3 className="mb-5 text-[16px] font-bold text-white">
              Contact Us
            </h3>

            <div className="space-y-4">

              <a
                href="mailto:support@ssjourney.com"
                className="flex items-start gap-2.5 text-[14px] text-slate-300 hover:text-[#ffae00] transition-colors"
              >
                <Mail className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" />
                <span className="break-all">support@ssjourney.com</span>
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-start gap-2.5 text-[14px] text-slate-300 hover:text-[#ffae00] transition-colors"
              >
                <Phone className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" />
                <span>+91 98765 43210</span>
              </a>

              <div className="flex items-start gap-2.5 text-[14px] text-slate-300">
                <Clock className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" />
                <span>24/7 Travel Support</span>
              </div>

              <div className="flex items-start gap-2.5 text-[14px] text-slate-300">
                <MapPin className="mt-0.5 h-[17px] w-[17px] shrink-0 text-[#ffae00]" />
                <span>Mumbai &amp; Delhi, India</span>
              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="mt-6 flex items-center gap-3">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-pink-600 transition-all"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-blue-600 transition-all"
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-black transition-all"
              >
                <span className="font-bold text-[16px]">𝕏</span>
              </a>

            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="
          mt-12 border-t border-white/10
          pt-5
          flex flex-col sm:flex-row
          items-center justify-between
          gap-4
        ">

          <p className="text-[13px] text-slate-400  ">
            © {year} Syolo Trips. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[13px]">

            <span className="text-slate-400">
              100% Verified Travel Platform
            </span>

            <span className="text-slate-600">•</span>

            <span className="flex items-center gap-2 font-semibold text-blue-500">
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              Secure Transactions
            </span>

          </div>
        </div>

      </div>
    </footer>
  );
};
export { Footer };
export default Footer;

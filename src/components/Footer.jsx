import { motion } from "framer-motion";
import appleLogo from "../../assets/App Store.537219f079dde0437e2c8e0e3ec2162d 1.png";
import playStoreLogo from "../../assets/Google Play.c5689d4f9b55e58a8076b39af11d5ab9 1.png";

const footerLinks = ["Home", "About us", "Contact us", "Privacy policy"];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/[0.06] px-[5%] pt-14 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr_1fr] gap-10 mb-12">
        {/* Brand */}
        <div>
          <a
            href="#"
            className="font-montserrat font-bold text-[28px] tracking-wide text-white no-underline block mb-3"
          >
            <span className="text-brand-red">Q</span>uickShow
          </a>

          <p className="font-montserrat text-white/40 text-sm leading-relaxed max-w-[280px] mb-6">
            This is a sample text on the website of Quickshow which is supposed
            to be a movie streaming platform where one can watch multiple
            movies.
          </p>
          <div className="flex gap-4">
            <img
              src={appleLogo}
              className="h-12 cursor-pointer hover:scale-105 transition"
            />
            <img
              src={playStoreLogo}
              className="h-12 cursor-pointer hover:scale-105 transition"
            />
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-montserrat text-xs font-semibold tracking-[1.5px] uppercase text-white/40 mb-5">
            Company
          </h4>

          <ul className="list-none space-y-3">
            {footerLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="font-montserrat text-white/70 hover:text-brand-red text-sm no-underline transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-montserrat text-xs font-semibold tracking-[1.5px] uppercase text-white/40 mb-5">
            Get in touch
          </h4>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-white/70">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8253A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.28 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +1-212 456 7890
            </div>

            <div className="flex items-center gap-2 text-sm text-white/70">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8253A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              contact@example.com
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="font-montserrat border-t border-white/[0.06] pt-6 text-center text-white/30 text-xs">
        Copyright 2025 © QuickShow. All Rights Reserved.
      </div>
    </footer>
  );
}

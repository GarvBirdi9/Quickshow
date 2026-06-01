import { motion } from "framer-motion";

const footerLinks = ["Home", "About us", "Contact us", "Privacy policy"];

function AppleLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-white/50"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.07c1.32.07 2.23.65 3 .68.96-.08 1.88-.73 3.04-.62 1.31.13 2.29.63 2.99 1.57-2.72 1.65-2.29 5.33.78 6.54-.53 1.32-1.2 2.69-1.81 5.04zM12.03 7c-.06-3.27 2.66-5.91 5.69-6 .37 3.08-2.74 6.02-5.69 6z" />
    </svg>
  );
}

function PlayStoreLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-white/50"
    >
      <path d="M3.18 23.76c.28.15.62.14.91-.03l12.18-6.71-2.72-2.72-10.37 9.46zm-1.07-20.3c-.08.23-.11.48-.11.74v19.6c0 .26.04.51.11.74l10.73-9.77L2.11 3.46zm18.47 8.51l-2.51-1.39-3.11 2.83 3.11 2.83 2.54-1.4c.73-.4.73-1.47-.03-1.87zm-12.64 2.16L3.18.24C2.89.07 2.55.06 2.26.21L13 10.97l-4.03 3.96z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/[0.06] px-[5%] pt-14 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr_1fr] gap-10 mb-12">
        {/* Brand */}
        <div>
          <a
            href="#"
            className="font-montserrat font-bold tracking-tight text-[28px] tracking-wide text-white no-underline block mb-3"
          >
            <span className="text-brand-red">Q</span>uickShow
          </a>
          <p className="font-montserrat font-bold tracking-tighttext-white/40 text-sm leading-relaxed max-w-[280px] mb-6">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>
          <div className="font-montserrat font-bold tracking-tight flex gap-3">
            {[
              { icon: <AppleLogo />, label: "App Store" },
              { icon: <PlayStoreLogo />, label: "Google Play" },
            ].map(({ icon, label }) => (
              <motion.button
                key={label}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 border border-white/[0.1] hover:border-white/25 rounded-lg px-4 py-2 text-xs font-medium text-white/70 transition-all duration-200"
              >
                {icon}
                {label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Company links */}
        <div>
          <h4 className="font-montserrat font-bold tracking-tight text-xs font-semibold tracking-[1.5px] uppercase text-white/40 mb-5">
            Company
          </h4>
          <ul className="list-none space-y-3">
            {footerLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="font-montserrat tracking-tight text-white/70 hover:text-brand-red text-sm no-underline transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-montserrat font-bold tracking-tight text-xs tracking-[1.5px] uppercase text-white/40 mb-5">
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

      {/* Bottom bar */}
      <div className="font-montserrat font-bold tracking-tight border-t border-white/[0.06] pt-6 text-center text-white/30 text-xs">
        Copyright 2025 © QuickShow. All Rights Reserved.
      </div>
    </footer>
  );
}

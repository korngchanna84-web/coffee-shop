import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-stone-200">

      <div className="max-w-7xl mx-auto px-6 py-6">

        {/* TOP SMALL ROW */}
        <div className="flex flex-col md:flex-row justify-between gap-4 text-xs text-white">

          {/* LEFT */}
          <div>
            <p className="font-bold">☕ KAFE</p>
            <p>Phnom Penh, Cambodia</p>
          </div>

          {/* MIDDLE */}
          <div>
            <p>Mon–Fri: 8AM–9PM</p>
            <p>Sat–Sun: 9AM–10PM</p>
          </div>

          {/* RIGHT */}
          <div className="space-y-1">
            <p>📧 korngchanna84@gmail.com</p>
            <p>📞 +855 96 78 64 833</p>
          </div>

        </div>

        {/* SOCIAL SMALL */}
        <div className="flex justify-center gap-4 mt-4 text-xs text-stone-600">
          <a className="hover:text-amber-800">Instagram</a>
          <a className="hover:text-amber-800">Facebook</a>
          <a className="hover:text-amber-800">TikTok</a>
        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-[10px] text-stone-500 mt-4">
          © 2026 Brew Haven
        </div>

      </div>
    </footer>
  );
}
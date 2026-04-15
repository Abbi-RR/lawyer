"use client";

import { useState, useEffect } from "react";
import { Star, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Lawyer = {
  name: string;
  rating: number;
  tag: string;
};

const lawyersData: Lawyer[] = [
  { name: "Andi Saputra", rating: 4.8, tag: "Pidana" },
  { name: "Budi Hartono", rating: 4.5, tag: "Perdata" },
  { name: "Sinta Dewi", rating: 4.9, tag: "Bisnis" },
  { name: "Rizky Pratama", rating: 4.7, tag: "Pajak" },
  { name: "Dewi Lestari", rating: 4.6, tag: "Perceraian" },
  { name: "Ahmad Fauzan", rating: 4.8, tag: "Pidana" },
  { name: "Citra Anggraini", rating: 4.9, tag: "Bisnis" },
  { name: "Fajar Nugroho", rating: 4.4, tag: "Perdata" },
];

const categories = ["Semua", "Pidana", "Perdata", "Bisnis", "Pajak", "Perceraian"];

export default function LawyerList() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [filtered, setFiltered] = useState<Lawyer[]>(lawyersData);

  useEffect(() => {
    let result = lawyersData;

    // filter kategori
    if (activeCategory !== "Semua") {
      result = result.filter((l) => l.tag === activeCategory);
    }

    // filter search
    result = result.filter((l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.tag.toLowerCase().includes(search.toLowerCase())
    );

    setFiltered(result);
  }, [search, activeCategory]);

  return (
    <div>

      {/* HEADER + SEARCH */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <h2 className="font-semibold text-lg text-gray-900">
            Advokat
          </h2>
          <p className="text-sm text-gray-400">
            Temukan advokat terbaik untuk kebutuhanmu
          </p>
        </div>

        <div className="flex items-center bg-white border border-gray-200 px-4 py-2 rounded-xl w-full md:w-[320px] shadow-sm">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama / bidang..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ml-2 outline-none w-full text-sm bg-transparent"
          />
        </div>

      </div>

      {/* 🔥 FILTER KATEGORI */}
      <div className="flex gap-3 overflow-x-auto mb-6 pb-2">

        {categories.map((cat) => {
          const isActive = activeCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition
                ${
                  isActive
                    ? "bg-green-600 text-white shadow"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }
              `}
            >
              {cat}
            </button>
          );
        })}

      </div>

      {/* RESULT */}
      <p className="text-sm text-green-600 mb-6">
        {filtered.length} hasil ditemukan
      </p>

      {/* 🔥 SCROLL */}
      <motion.div className="flex gap-6 overflow-x-auto pb-4 scroll-smooth">
        <AnimatePresence>
          {filtered.map((l) => (
            <motion.div
              key={l.name}
              whileHover={{ scale: 1.04 }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="min-w-[320px] md:min-w-[360px] bg-white rounded-3xl p-6 border border-gray-100 hover:shadow-xl transition flex-shrink-0"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center text-green-600 font-bold text-lg">
                  {l.name.charAt(0)}
                </div>

                <div>
                  <p className="font-semibold text-gray-800 text-base">
                    {l.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    Advokat Profesional
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-yellow-500 mb-3">
                <Star className="w-4 h-4 fill-yellow-400" />
                <span className="text-sm text-gray-700">
                  {l.rating}
                </span>
              </div>

              <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full mb-5 inline-block">
                {l.tag}
              </span>

              <button className="w-full bg-green-600 text-white text-sm py-2.5 rounded-xl hover:bg-green-700 transition">
                Chat Sekarang
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* EMPTY */}
      {filtered.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          Tidak ditemukan hasil
        </p>
      )}

    </div>
  );
}
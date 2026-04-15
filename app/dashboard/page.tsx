"use client";

import Header from "@/components/Header";
import QuickActions from "@/components/QuickActions";
import PracticeArea from "@/components/PracticeArea";
import LawyerList from "@/components/LawyerList";

export default function DashboardPage() {
  return (
    <main className="bg-gray-50 min-h-screen">

      {/* 🔥 BANNER */}
      <div className="relative bg-gradient-to-r from-green-600 to-green-500 text-white overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <div className="max-w-lg">
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
              Butuh Bantuan Hukum?
            </h1>

            <p className="text-sm text-white/80 mt-4 leading-relaxed">
              Konsultasi dengan advokat terpercaya secara cepat, aman, dan profesional.
            </p>

            <div className="flex gap-3 mt-8">
              <button className="bg-white text-green-600 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-100 transition">
                Konsultasi Sekarang
              </button>

              <button className="border border-white/30 px-5 py-2.5 rounded-xl text-sm hover:bg-white/10 transition">
                Pelajari
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 🔽 CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 space-y-10">

        <Header />

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <QuickActions />
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <PracticeArea />
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <LawyerList />
        </div>

      </div>

    </main>
  );
}
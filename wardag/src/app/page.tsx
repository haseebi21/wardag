"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Find Your Dream Property
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Explore houses, apartments, and commercial properties with trusted 
          listings and professional guidance.
        </p>
        <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
          Browse Properties
        </button>
      </section>

      {/* Property Categories */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Houses</h3>
          <p className="mt-2 text-gray-600">
            Beautiful family homes in safe neighborhoods with modern amenities.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Apartments</h3>
          <p className="mt-2 text-gray-600">
            Stylish and affordable apartments in the heart of the city.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Commercial</h3>
          <p className="mt-2 text-gray-600">
            Offices, shops, and commercial spaces perfect for your business.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Property World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;
"use client"

import { useEffect, useState } from "react"
import { ArrowBigRight, LucideArrowRight } from "lucide-react"
import Hero from '../section/Landing/Hero'
import Why from '../section/Landing/Why'
import CTA from '../section/Landing/CTA'
import { useParkingData } from "./services/api.services"

export default function Home() {
  const { data, isLoading, error } = useParkingData()

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error...</p>

  console.log(data)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-20">
        <div className="mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">MyApp</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </nav>

      <main className="px-40">
      {/* Hero Section */}
        <Hero />

        {/* Why Section */}
        <Why />

        {/* CTA */}
        <CTA />
      </main>

      {/* Footer */}
      {/* <footer className="bg-gray-900 text-white py-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </p>
      </footer> */}

    </div>
  )
}
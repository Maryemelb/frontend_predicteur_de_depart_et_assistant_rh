'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-white">
                Retention<span className="text-emerald-400">AI</span>
              </span>
            </div>
            <div className="flex gap-4">
          
              <Link href="/Auth/login" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition">
                Se connecter
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-75"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-6">
          <div className="text-center space-y-5">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-4">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-emerald-300 text-sm font-medium">
                IA • RH • Prédiction de départ
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black text-white leading-tight">
              Anticipez les départs
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-500 to-lime-400">
                et retenez vos talents clés
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              RetentionAI combine Machine Learning supervisé et IA générative pour prédire le risque de départ d’un employé et générer des plans de rétention personnalisés.
            </p>

          </div>
        </div>
      </section>


      {/* Problem / Solution */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">
                Les limites des processus RH classiques
              </h2>

              <div className="space-y-4">
                {[
                  ['Décisions réactives', 'Basées sur des analyses après départs'],
                  ['Manque de personnalisation', 'Actions RH non adaptées à chaque profil'],
                  ['Charge manuelle importante', 'Temps et efforts élevés pour chaque analyse'],
                ].map(([title, desc], i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mt-1">
                      <span className="text-red-400 text-sm">✕</span>
                    </div>
                    <div>
                      <div className="text-white font-medium">{title}</div>
                      <div className="text-slate-400 text-sm">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">
                La solution RetentionAI
              </h2>

              <div className="space-y-4">
                {[
                  ['Prédiction automatique', 'Évalue le risque de départ en quelques secondes'],
                  ['Plans de rétention personnalisés', 'Recommandations adaptées à chaque employé'],
                  ['Traçabilité et sécurité', 'API sécurisée avec JWT et PostgreSQL'],
                ].map(([title, desc], i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-1">
                      <span className="text-emerald-400 text-sm">✓</span>
                    </div>
                    <div>
                      <div className="text-white font-medium">{title}</div>
                      <div className="text-slate-400 text-sm">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

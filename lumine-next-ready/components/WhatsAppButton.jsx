'use client'
import React from 'react'
import config from './config'

export default function WhatsAppButton(){
  const phone = (config.WHATSAPP_PHONE || '').replace(/\D/g, '')
  const message = encodeURIComponent(config.WHATSAPP_MESSAGE || 'Hola!')
  const href = phone ? `https://wa.me/${phone}?text=${message}` : `https://wa.me/?text=${message}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir chat de WhatsApp"
      className="fixed z-50 right-5 bottom-5 shadow-lg hover:shadow-xl transition-all"
    >
      <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-green-500 to-green-600 text-white">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12.79A9 9 0 1 1 11.21 3 9 9 0 0 1 21 12.79z"></path>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M22 22l-4.35-1.17"></path>
        </svg>
      </div>
    </a>
  )
}
import { useState, useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'

import Home from './pages/Home'
import Tramites from './pages/Tramites'
import TramiteDetalle from './pages/TramiteDetalle'
import AvisoPrivacidad from './pages/AvisoPrivacidad'
import NotFound from './pages/NotFound'

import { IconMessageCircle } from './components/Icons'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [preselected, setPreselected] = useState<string | undefined>()

  const openContact = useCallback((situation?: string) => {
    setPreselected(situation)
    setModalOpen(true)
  }, [])

  const closeContact = useCallback(() => {
    setModalOpen(false)
  }, [])

  return (
    <>
      <Navbar onOpenContact={openContact} />

      <Routes>
        <Route path="/"                      element={<Home            onOpenContact={openContact} />} />
        <Route path="/tramites"              element={<Tramites        onOpenContact={openContact} />} />
        <Route path="/tramites/:id"          element={<TramiteDetalle  onOpenContact={openContact} />} />
        <Route path="/aviso-de-privacidad"   element={<AvisoPrivacidad />} />
        <Route path="*"                      element={<NotFound />} />
      </Routes>

      <Footer />

      {/* Modal de contacto */}
      <ContactModal
        open={modalOpen}
        onClose={closeContact}
        preselectedSituation={preselected}
      />

      {/* Botón flotante — solo móvil */}
      <button
        className="fab"
        aria-label="Pedir apoyo"
        onClick={() => openContact()}
      >
        <IconMessageCircle size={22} />
        Pedir apoyo
      </button>
    </>
  )
}

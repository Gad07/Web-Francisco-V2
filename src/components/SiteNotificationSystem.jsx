import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext.jsx';
import PopUpRenderer from './PopUpRenderer.jsx';

// Tiempo mínimo entre apariciones del mismo pop-up (por defecto 4 horas).
// Se puede ajustar por pop-up desde el panel de administración (cooldownHours).
const DEFAULT_POPUP_COOLDOWN_HOURS = 4;

const getCooldownHours = (popup) => {
  const hours = Number(popup?.cooldownHours);
  if (Number.isFinite(hours) && hours >= 0) return hours;
  return DEFAULT_POPUP_COOLDOWN_HOURS;
};

const getCooldownKey = (popupId) => `cga_popup_cooldown_${popupId}`;

/**
 * Devuelve true si el pop-up todavía está en su periodo de enfriamiento.
 * Se guarda en localStorage (persiste entre visitas y recargas).
 */
const isPopupInCooldown = (popup) => {
  const hours = getCooldownHours(popup);
  if (!popup?.id || hours <= 0) return false;
  try {
    const until = Number(localStorage.getItem(getCooldownKey(popup.id)));
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
};

/** Marca el pop-up como mostrado, iniciando su cooldown. */
const startPopupCooldown = (popup) => {
  const hours = getCooldownHours(popup);
  if (!popup?.id || hours <= 0) return;
  try {
    localStorage.setItem(
      getCooldownKey(popup.id),
      String(Date.now() + hours * 60 * 60 * 1000)
    );
  } catch {
    /* localStorage no disponible (modo privado / permisos) */
  }
};

export default function SiteNotificationSystem() {
  const { siteSettings, getActivePopupForRoute } = useSiteSettings();
  const location = useLocation();
  const [activePopup, setActivePopup] = useState(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const popupTriggeredRef = useRef(false);

  const isAdmin = location.pathname.startsWith('/admin');

  // Avisa a la navbar (u otros componentes) que hay un pop-up abierto,
  // para que se oculte mientras esté visible.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('cga:popup', { detail: { open: popupOpen } })
    );
  }, [popupOpen]);

  // Al desmontar, garantiza que la navbar vuelva a mostrarse.
  useEffect(() => {
    return () => {
      window.dispatchEvent(
        new CustomEvent('cga:popup', { detail: { open: false } })
      );
    };
  }, []);

  // Evaluar pop-up activo en la ruta actual
  useEffect(() => {
    if (isAdmin) {
      setPopupOpen(false);
      setActivePopup(null);
      return;
    }

    const popup = getActivePopupForRoute(location.pathname);
    setActivePopup(popup);
    setPopupOpen(false);
    popupTriggeredRef.current = false;

    if (!popup || !popup.enabled) {
      return;
    }

    const sessionKey = `cga_popup_seen_${popup.id}`;
    if (popup.oncePerSession && sessionStorage.getItem(sessionKey)) {
      return;
    }

    // Cooldown: no volver a mostrar el mismo pop-up hasta que expire su ventana.
    if (isPopupInCooldown(popup)) {
      return;
    }

    const triggerPopup = () => {
      if (popupTriggeredRef.current) return;
      popupTriggeredRef.current = true;
      setPopupOpen(true);
      startPopupCooldown(popup);
      if (popup.oncePerSession) {
        sessionStorage.setItem(sessionKey, 'true');
      }
    };

    // DISPARADOR 1: POR TIEMPO
    if (popup.triggerType === 'time' || !popup.triggerType) {
      const delay = (popup.triggerDelaySeconds || 3) * 1000;
      const timer = setTimeout(triggerPopup, delay);
      return () => clearTimeout(timer);
    }

    // DISPARADOR 2: POR SCROLL
    if (popup.triggerType === 'scroll') {
      const threshold = (popup.triggerScrollPercent || 35) / 100;
      const handleScroll = () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight <= 0) return;
        const currentProgress = window.scrollY / totalHeight;
        if (currentProgress >= threshold) {
          triggerPopup();
          window.removeEventListener('scroll', handleScroll);
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }

    // DISPARADOR 3: POR INTENTO DE SALIDA (EXIT INTENT)
    if (popup.triggerType === 'exit') {
      const handleMouseLeave = (e) => {
        if (e.clientY <= 15) {
          triggerPopup();
          document.removeEventListener('mouseleave', handleMouseLeave);
        }
      };

      document.addEventListener('mouseleave', handleMouseLeave);
      return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }
  }, [location.pathname, getActivePopupForRoute, isAdmin]);

  if (isAdmin) return null;

  return (
    <>
      {/* ─── POP-UP ACTIVO PARA LA RUTA ACTUAL (CON 1 SOLO POP-UP ACTIVO POR SECCIÓN) ─── */}
      <AnimatePresence>
        {popupOpen && activePopup && activePopup.enabled && (
          <PopUpRenderer
            popup={activePopup}
            onClose={() => setPopupOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

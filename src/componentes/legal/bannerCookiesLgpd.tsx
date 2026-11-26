import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, ShieldCheck } from 'lucide-react';

interface PropriedadesBannerCookies {
  aoAbrirPrivacidade: () => void;
}

export const BannerCookiesLgpd: React.FC<PropriedadesBannerCookies> = ({
  aoAbrirPrivacidade
}) => {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const consentimentoSalvo = localStorage.getItem('consentimentoLgpdCookies');
    if (!consentimentoSalvo) {
      const temporizador = setTimeout(() => setVisivel(true), 1200);
      return () => clearTimeout(temporizador);
    }
  }, []);

  const aceitarTodos = () => {
    localStorage.setItem('consentimentoLgpdCookies', 'todos');
    setVisivel(false);
  };

  const aceitarApenasNecessarios = () => {
    localStorage.setItem('consentimentoLgpdCookies', 'necessarios');
    setVisivel(false);
  };

  return (
    <AnimatePresence>
      {visivel && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-24 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-lg z-50 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl p-5 shadow-2xl text-slate-800"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5 border border-emerald-100">
              <Cookie className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacidade & Cookies (LGPD)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Utilizamos cookies essenciais para garantir a melhor experiência em nosso site. Seus dados estão seguros conosco de acordo com nossa{' '}
                <button
                  type="button"
                  onClick={aoAbrirPrivacidade}
                  className="font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Política de Privacidade
                </button>.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={aceitarApenasNecessarios}
              className="w-full sm:w-auto px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
            >
              Apenas Necessários
            </button>
            <button
              type="button"
              onClick={aceitarTodos}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-colors shadow-sm"
            >
              Aceitar Todos
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

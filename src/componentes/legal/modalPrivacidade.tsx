import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';

interface PropriedadesModalPrivacidade {
  aberto: boolean;
  aoFechar: () => void;
  nomeEmpresa: string;
}

export const ModalPrivacidade: React.FC<PropriedadesModalPrivacidade> = ({
  aberto,
  aoFechar,
  nomeEmpresa
}) => {
  useEffect(() => {
    if (aberto) {
      const estiloOriginal = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = estiloOriginal;
      };
    }
  }, [aberto]);

  return (
    <AnimatePresence>
      {aberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={aoFechar}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 z-10 text-slate-800"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-emerald-700">
                <ShieldCheck className="w-6 h-6" />
                <h3 className="text-xl font-bold text-slate-900">Política de Privacidade</h3>
              </div>
              <button
                onClick={aoFechar}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm text-slate-600 leading-relaxed font-sans">
              <p>
                A <strong>{nomeEmpresa}</strong> tem o compromisso de proteger a sua privacidade e os seus dados pessoais, em estrita conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD).
              </p>

              <h4 className="font-bold text-slate-900 text-base pt-2">1. Coleta de Informações</h4>
              <p>
                Coletamos apenas informações estritamente necessárias fornecidas voluntariamente ao entrar em contato conosco pelo WhatsApp ou formulários, tais como nome e telefone, exclusivamente para responder solicitações de agendamento e dúvidas.
              </p>

              <h4 className="font-bold text-slate-900 text-base pt-2">2. Uso e Finalidade dos Dados</h4>
              <p>
                Seus dados não são compartilhados com terceiros para fins publicitários e são utilizados única e exclusivamente para viabilizar o atendimento e a prestação dos serviços solicitados.
              </p>

              <h4 className="font-bold text-slate-900 text-base pt-2">3. Uso de Cookies</h4>
              <p>
                Utilizamos cookies essenciais para garantir o funcionamento correto e seguro desta página. Não utilizamos cookies invasivos de rastreamento sem o seu consentimento prévio.
              </p>

              <h4 className="font-bold text-slate-900 text-base pt-2">4. Direitos do Titular</h4>
              <p>
                Você tem o direito de solicitar a confirmação, o acesso ou a eliminação dos seus dados a qualquer momento entrando em contato diretamente com nossa equipe.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={aoFechar}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-colors cursor-pointer"
              >
                Entendi e Concordo
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

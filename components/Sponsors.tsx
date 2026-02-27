
import React, { useState } from 'react';

export const Sponsors: React.FC = () => {
  const [vargemAltaActive, setVargemAltaActive] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    empresa: '',
    responsavel: '',
    email: '',
    telefone: '',
    mensagem: ''
  });

  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/prosperidadefutebolclube@gmail.com';

  const goldSponsors = [
    "https://files.catbox.moe/o4zcim.jpeg",
    "https://files.catbox.moe/hkhutu.jpeg",
    "https://files.catbox.moe/rbj4k1.jpeg",
    "https://files.catbox.moe/720o2y.jpeg"
  ];

  const officialSupporters = [
    "https://files.catbox.moe/ro2lxk.jpeg", 
    "https://files.catbox.moe/hi37yz.jpeg",
    "https://files.catbox.moe/pjf5wv.jpeg",
    "https://files.catbox.moe/cy00lf.jpeg",
    "https://files.catbox.moe/3v06oy.jpeg",
    "https://files.catbox.moe/98pm98.jpeg"
  ];

  const cityHallLogo = "https://files.catbox.moe/ro2lxk.jpeg";

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);

    try {
      // Envio direto para o e-mail do clube via FormSubmit (sem backend)
      await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _subject: 'Novo cadastro - Seja um Parceiro',
          _template: 'table',
          _captcha: 'false'
        })
      });
    } catch (err) {
      console.error('Erro ao enviar proposta de parceria:', err);
      // Mantemos a UX atual, mas informamos caso haja falha de conexão.
      alert('Erro de conexão ao enviar proposta. Verifique sua internet e tente novamente.');
    } finally {
      setTimeout(() => {
        setIsModalOpen(false);
        setFormSubmitted(false);
        setFormData({ empresa: '', responsavel: '', email: '', telefone: '', mensagem: '' });
      }, 3000);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Header */}
      <div className="py-32 relative overflow-hidden bg-white border-b border-gray-100">
         <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-prosperidade-red/5 rounded-full blur-[120px] -mr-48 -mt-48"></div>
         
         <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <h1 className="text-5xl md:text-8xl font-heading font-bold uppercase mb-6 tracking-tight text-gray-900">
              NOSSOS <span className="text-prosperidade-red">PARCEIROS</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-500 font-light italic">
              Grandes marcas que acreditam na tradição e no futuro do Prosperidade FC.
            </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24">
        
        {/* Master Sponsor */}
        <div className="mb-32">
            <div className="flex items-center justify-center mb-12">
                <div className="h-[2px] bg-gray-100 flex-grow max-w-[200px]"></div>
                <span className="mx-8 font-black uppercase tracking-[0.4em] text-xs text-prosperidade-red">Patrocínio Master</span>
                <div className="h-[2px] bg-gray-100 flex-grow max-w-[200px]"></div>
            </div>
            <div className="flex justify-center">
                <div className="w-full max-w-4xl bg-white border border-gray-100 shadow-xl rounded-[40px] overflow-hidden group hover:border-prosperidade-red/40 transition-all duration-500 transform hover:-translate-y-4 cursor-pointer p-8 md:p-16">
                    <img 
                      src="https://files.catbox.moe/ro2lxk.jpeg" 
                      alt="Prefeitura de Vargem Alta - Patrocinador Master" 
                      className="max-h-[300px] md:max-h-[400px] w-full object-contain"
                    />
                </div>
            </div>
        </div>

        {/* Gold Sponsors */}
        <div className="mb-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {goldSponsors.map((url, i) => (
                    <div key={i} className="bg-white border border-gray-100 h-64 rounded-[32px] flex items-center justify-center p-8 shadow-sm hover:shadow-2xl hover:border-prosperidade-red/20 transition-all duration-500 cursor-pointer overflow-hidden group">
                        <img 
                          src={url} 
                          alt={`Patrocinador ${i + 1}`} 
                          className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                        />
                    </div>
                ))}
            </div>
        </div>

        {/* Official Supporters */}
        <div className="mb-32">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {officialSupporters.map((url, i) => {
                    const isCityHall = url === cityHallLogo;
                    return (
                        <div 
                          key={i} 
                          onClick={() => isCityHall && setVargemAltaActive(!vargemAltaActive)}
                          className={`bg-white border-2 rounded-[32px] flex flex-col items-center justify-center p-6 transition-all duration-500 overflow-hidden group shadow-sm ${isCityHall ? 'cursor-pointer border-prosperidade-red/20 hover:border-prosperidade-red hover:shadow-xl' : 'border-gray-50 hover:border-gray-200 hover:shadow-md'}`}
                        >
                             <div className="h-32 w-full flex items-center justify-center">
                                <img 
                                  src={url} 
                                  alt={isCityHall ? "Prefeitura de Vargem Alta" : `Apoio ${i + 1}`} 
                                  className={`max-w-full max-h-full object-contain transition-all duration-500 ${isCityHall && vargemAltaActive ? 'scale-110' : 'group-hover:scale-110'}`} 
                                />
                             </div>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* CTA Section */}
        <div className="bg-prosperidade-red rounded-[50px] overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-white/5 opacity-30"></div>
            <div className="relative z-10 px-10 py-16 md:p-24 text-center md:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
                <div>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 uppercase tracking-tight italic">SUA MARCA NA <span className="text-white underline decoration-white/30">ARMADURA</span></h2>
                    <p className="text-white/80 text-lg max-w-xl font-light italic">Exponha sua marca para milhares de torcedores apaixonados e faça parte da elite do futebol capixaba.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-prosperidade-red font-black py-6 px-16 rounded-2xl uppercase tracking-[0.3em] hover:bg-gray-800 hover:text-white transition-all duration-500 transform hover:scale-105 shadow-2xl whitespace-nowrap text-sm"
                >
                    Pedido de Parceria
                </button>
            </div>
        </div>

      </div>

      {/* Partnership Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md" onClick={() => !formSubmitted && setIsModalOpen(false)}></div>
          
          <div className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-fade-in border border-gray-100">
            {formSubmitted ? (
              <div className="p-16 text-center">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-3xl font-heading font-bold uppercase italic text-gray-900 mb-4">Pedido Enviado!</h3>
                <p className="text-gray-500 font-medium">Nossa equipe comercial entrará em contato em breve.</p>
              </div>
            ) : (
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-3xl font-heading font-bold uppercase italic text-gray-900">PROPOSTA DE <span className="text-prosperidade-red">PARCERIA</span></h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-prosperidade-red transition-colors">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">NOME DA EMPRESA</label>
                      <input 
                        required 
                        type="text" 
                        value={formData.empresa}
                        onChange={(e) => setFormData({...formData, empresa: e.target.value})}
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-prosperidade-red transition-all font-bold text-sm uppercase" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">RESPONSÁVEL</label>
                      <input 
                        required 
                        type="text" 
                        value={formData.responsavel}
                        onChange={(e) => setFormData({...formData, responsavel: e.target.value})}
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-prosperidade-red transition-all font-bold text-sm uppercase" 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">EMAIL CORPORATIVO</label>
                      <input 
                        required 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-prosperidade-red transition-all font-bold text-sm" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">TELEFONE / WHATSAPP</label>
                      <input 
                        required 
                        type="tel" 
                        value={formData.telefone}
                        onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-prosperidade-red transition-all font-bold text-sm" 
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">MENSAGEM / INTERESSE</label>
                    <textarea 
                      required 
                      rows={3}
                      value={formData.mensagem}
                      onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                      placeholder="Conte-nos como gostaria de apoiar o Prospê..."
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-prosperidade-red transition-all font-medium text-sm" 
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-prosperidade-red text-white font-black py-4 rounded-xl uppercase tracking-[0.3em] hover:bg-gray-900 transition-all shadow-xl shadow-prosperidade-red/20 active:scale-95 text-xs"
                  >
                    ENVIAR PROPOSTA
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

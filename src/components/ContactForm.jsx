import React from 'react';
import { Calculator } from 'lucide-react';

export default function ContactForm() {
  return (
    <section id="contact" className="py-20 lg:py-24 bg-brand-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-brand-red opacity-20 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold mb-6">
                <Calculator size={16} />
                <span>Бесплатный расчет</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-black mb-6 leading-tight">
                Получите честный аудит вашей сметы или расчет проекта за 2 часа
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Наш инженер найдет скрытые переплаты в предложениях конкурентов и укажет на критические ошибки в «пироге». Оставьте номер — мы свяжемся, чтобы уточнить детали и отправить вам расчет в трех вариантах бюджета.
              </p>
            </div>
            
            <form className="bg-white rounded-2xl p-8 max-w-md w-full mx-auto lg:ml-auto">
              <h3 className="text-2xl font-bold text-brand-dark mb-6">Оставить заявку</h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
                  <input type="text" placeholder="Иван Иванов" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none text-brand-dark" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Телефон *</label>
                  <input type="tel" placeholder="+7 (999) 000-00-00" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none text-brand-dark" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Есть готовая смета?</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none text-brand-dark bg-white">
                    <option>Да, хочу аудит</option>
                    <option>Нет, нужен расчет с нуля</option>
                  </select>
                </div>
              </div>
              
              <button type="submit" className="w-full bg-brand-red text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl">
                Получить расчет
              </button>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности.
              </p>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ShieldCheck, HardHat, FileSignature } from 'lucide-react';

export default function Hero() {
  return (
    <header className="relative bg-brand-gray overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 w-full z-10 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          {/* Mock Logo matching the provided image style */}
          <div className="flex flex-col">
            <span className="text-[10px] tracking-widest text-brand-red font-bold uppercase mb-[-4px]">Кровельные работы</span>
            <span className="text-3xl font-serif font-black text-brand-dark tracking-tight">
              КРЫШНО<span className="text-brand-red">ФФ</span>
            </span>
          </div>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-brand-dark">
          <a href="#trust" className="hover:text-brand-red transition-colors">Гарантии</a>
          <a href="#services" className="hover:text-brand-red transition-colors">Услуги</a>
          <a href="#team" className="hover:text-brand-red transition-colors">Команда</a>
          <a href="#reviews" className="hover:text-brand-red transition-colors">Отзывы</a>
        </div>
        <a href="#contact" className="hidden md:inline-flex bg-brand-red text-white px-5 py-2.5 rounded hover:bg-red-700 transition-colors font-medium">
          Заказать расчет
        </a>
      </nav>

      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100/50 text-brand-red text-sm font-semibold mb-6">
            <ShieldCheck size={16} />
            <span>Защита от фирм-однодневок</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black mb-6">
            Кровля <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-500">без протечек</span> с полной юридической ответственностью за безопасность
          </h1>
          <p className="text-lg lg:text-xl text-gray-700 mb-8 leading-relaxed">
            Фиксируем смету до рубля и страхуем объект на <span className="font-bold text-brand-dark">50 000 000 ₽</span>. Если рабочий упадет или повредит фасад — отвечаем мы, а не вы.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#contact" className="bg-brand-red text-white text-center px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 hover:shadow-lg hover:-translate-y-0.5 transition-all w-full sm:w-auto flex justify-center items-center gap-2">
              <FileSignature size={20} />
              Рассчитать стоимость и забронировать инженера
            </a>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <HardHat size={18} className="text-brand-red" />
              <span>Свои штатные бригады</span>
            </div>
            <div className="flex items-center gap-2">
              <FileSignature size={18} className="text-brand-red" />
              <span>Работаем по договору и СРО</span>
            </div>
          </div>
        </div>
        
        {/* Placeholder for Hero Video - placed on the right */}
        <div className="relative hidden lg:block h-[600px] w-full bg-slate-200 rounded-2xl overflow-hidden shadow-2xl skew-y-3 origin-top-left border-8 border-white">
           <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/40 to-transparent mix-blend-multiply z-10"></div>
           <video
             autoPlay
             loop
             muted
             playsInline
             className="w-full h-full object-cover"
           >
             {/* Замените ссылку ниже на путь к вашему видео, если хотите использовать свой файл */}
             <source src="https://cdn.coverr.co/videos/coverr-building-a-roof-2936/1080p.mp4" type="video/mp4" />
             Ваш браузер не поддерживает видео.
           </video>
        </div>
      </div>
    </header>
  );
}

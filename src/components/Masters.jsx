import React from 'react';
import { Award, Briefcase, Ruler } from 'lucide-react';

export default function Masters() {
  const masters = [
    {
      name: "Алексей Данилов",
      role: "Ведущий инженер",
      experience: "14 лет опыта",
      desc: "Рассчитал нагрузки для 400+ частных домов в Подмосковье. Гарантирует, что ваша стропильная система выдержит аномальный снегопад без прогибов.",
      icon: <Ruler className="text-brand-red w-8 h-8" />
    },
    {
      name: "Михаил Власов",
      role: "Руководитель службы технадзора",
      experience: "Бывший эксперт сертификационного центра",
      desc: "Лично принимает каждый этап: от пароизоляции до конька. Его результат — 0 гарантийных обращений по его объектам за последние 4 года.",
      icon: <Award className="text-brand-red w-8 h-8" />
    },
    {
      name: "Дмитрий Соколов",
      role: "Старший монтажник",
      experience: "Аттестация Технониколь",
      desc: "Специалист по работе с фальцем и ПВХ-мембранами. Сдает объекты в среднем на 3 дня раньше срока без потери качества за счет отлаженной логистики внутри бригады.",
      icon: <Briefcase className="text-brand-red w-8 h-8" />
    }
  ];

  return (
    <section id="team" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-black mb-6">Мы гордимся нашими людьми</h2>
          <p className="text-gray-600 text-lg">
            У нас нет «случайных» бригад. За вашу крышу отвечают штатные специалисты с подтвержденным опытом.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {masters.map((master, idx) => (
            <div key={idx} className="group relative pt-12">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-white border-2 border-gray-100 rounded-full p-4 shadow-sm group-hover:scale-110 group-hover:border-brand-red transition-all z-10">
                {master.icon}
              </div>
              <div className="bg-gray-50 rounded-2xl pt-16 pb-8 px-8 text-center h-full border border-gray-100 group-hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold mb-1">{master.name}</h3>
                <div className="text-brand-red font-medium text-sm mb-2">{master.role}</div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-200 pb-4 inline-block">{master.experience}</div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {master.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

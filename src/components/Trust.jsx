import React from 'react';
import { ShieldCheck, Ruler, Camera } from 'lucide-react';

export default function Trust() {
  const facts = [
    {
      icon: <ShieldCheck className="text-brand-red w-10 h-10 mb-4" />,
      title: "10 лет гарантии в договоре",
      desc: "Если за это время возникнет протечка — устраняем за свой счет в течение 48 часов. Это закреплено юридически, а не на словах."
    },
    {
      icon: <Ruler className="text-brand-red w-10 h-10 mb-4" />,
      title: "0 ₽ скрытых платежей",
      desc: "Цена материалов и работ фиксируется до начала монтажа. Мы сами оплачиваем разницу, если ошиблись в расчетах."
    },
    {
      icon: <Camera className="text-brand-red w-10 h-10 mb-4" />,
      title: "1248 сданных объектов",
      desc: "Средний срок службы наших крыш без ремонта — 15 лет. Каждый узел проверен технадзором и зафиксирован на фото."
    }
  ];

  return (
    <section id="trust" className="py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-black mb-6">Работать с нами — это значит спать спокойно</h2>
          <p className="text-gray-600 text-lg">
            Мы берем на себя полную ответственность за результат и прозрачность процессов, исключая главные страхи заказчиков.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {facts.map((fact, index) => (
            <div key={index} className="glass-panel p-8 rounded-2xl hover:shadow-xl transition-shadow border-t-4 border-t-brand-red">
              {fact.icon}
              <h3 className="text-xl font-bold mb-3">{fact.title}</h3>
              <p className="text-gray-600 leading-relaxed">{fact.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

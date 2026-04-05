import React from 'react';
import { AlertOctagon, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Монтаж плоской кровли и террас",
      pain: "Страх, что через 2 года «пирог» зацветет, а вода пойдет в дом.",
      result: "Герметичная система с расчетным уклоном и подогревом воронок. Вы получаете эксплуатируемую террасу, которая выдержит 100 циклов заморозки без единой микротрещины."
    },
    {
      title: "Устройство скатной кровли любой сложности",
      pain: "Шум от дождя и огромные счета за отопление из-за утечек тепла.",
      result: "Энергоэффективный «кровельный пирог» с базальтовым утеплением 200+ мм. В доме идеальная тишина, а затраты на обогрев мансарды снижаются на 35%."
    },
    {
      title: "Аудит и исправление чужих ошибок",
      pain: "Наняли «универсалов», крыша потекла, а подрядчик не берет трубку.",
      result: "Проводим дефектовку тепловизором, находим мостики холода и ошибки в вентиляции. Восстанавливаем герметичность узлов за 7 дней с сохранением вашего чистового фасада."
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-black mb-16 text-center">Решаем проблемы, а не создаем новые</h2>
        
        <div className="space-y-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100 grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">{service.title}</h3>
                <div className="bg-red-50 text-red-900 p-5 rounded-xl mb-6 flex items-start gap-3">
                  <AlertOctagon className="text-brand-red shrink-0 mt-0.5" size={20} />
                  <div>
                    <span className="block font-bold text-sm uppercase tracking-wider mb-1 text-brand-red">Страх клиента</span>
                    <p>{service.pain}</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-green-50 text-green-900 p-6 rounded-xl flex items-start gap-4 h-full border border-green-100">
                  <CheckCircle2 className="text-green-600 shrink-0 mt-0.5" size={24} />
                  <div>
                    <span className="block font-bold text-sm uppercase tracking-wider mb-2 text-green-700">Наш результат</span>
                    <p className="text-lg leading-relaxed">{service.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

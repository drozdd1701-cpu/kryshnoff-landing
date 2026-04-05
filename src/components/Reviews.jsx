import React from 'react';
import { MessageSquareQuote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      author: "Игорь В.",
      location: "КП «Миллениум Парк»",
      text: "Пришли с готовой сметой от другой фирмы. Ребята сделали аудит и показали, что там \"забыли\" включить половину крепежа и аэраторы, чтобы занизить цену. В итоге заказал у них. Работали четко, каждый вечер в WhatsApp видеоотчет — я на стройку даже не ездил. Крыша пережила две зимы, всё сухо."
    },
    {
      author: "Анна Семенова",
      location: "Частный дом",
      text: "Боялась за газон и отделку дома при замене черепицы. Бригада Дмитрия всё укрыла пленкой, мусор собирали сразу в контейнер. Очень вежливые, в бытовке порядок. Главное — цена в процессе не выросла ни на копейку, хотя материалы подорожали."
    },
    {
      author: "Сергей Николаевич",
      location: "Гараж и терраса",
      text: "Делали плоскую кровлю на гараже и террасу. Проверил толщину мембраны микрометром при разгрузке — всё четко по смете, никакого обмана. Приятно работать с профи, которые не \"втюхивают\" самое дорогое, а объясняют разницу на цифрах."
    }
  ];

  return (
    <section id="reviews" className="py-20 lg:py-24 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-4xl font-black mb-6">Говорят наши клиенты</h2>
          <div className="w-20 h-1 bg-brand-red rounded"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm relative">
              <MessageSquareQuote className="absolute top-6 right-8 text-gray-100 w-16 h-16" />
              <div className="relative z-10">
                <p className="italic text-gray-700 leading-relaxed mb-6">«{review.text}»</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-400">
                    {review.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark">{review.author}</h4>
                    <span className="text-xs text-gray-500">{review.location}</span>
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

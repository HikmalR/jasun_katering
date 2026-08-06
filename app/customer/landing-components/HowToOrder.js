import { steps } from "./howToOrderData";

export default function HowToOrder() {

  return (
    <section className="py-16 bg-[#FFE600]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Cara Memesan</h2>
          <p className="text-black/80 max-w-2xl mx-auto">
            Empat langkah mudah untuk menghadirkan kelezatan Jasun Katering di acara Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#006D33] rounded-full flex items-center justify-center shadow-lg">
                  {step.icon}
                </div>
              </div>
              <div className="text-2xl font-bold text-black mb-2">{step.number}. {step.title}</div>
              <p className="text-black/80">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

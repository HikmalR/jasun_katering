export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Ibu Siti Rahayu",
      location: "Jakarta Selatan",
      rating: 5,
      comment: "Katering dari Jasun sangat memuaskan! Makanannya enak, porsi pas, dan pelayanannya ramah. Acara pernikahan kami jadi sempurna berkat Jasun Katering."
    },
    {
      id: 2,
      name: "Bapak Ahmad Fauzi",
      location: "Bandung",
      rating: 5,
      comment: "Sudah beberapa kali pesan untuk acara kantor. Selalu tepat waktu dan kualitas makanan konsisten. Harga juga sangat bersahabat. Recommended!"
    },
    {
      id: 3,
      name: "Ibu Rina Marlina",
      location: "Depok",
      rating: 5,
      comment: "Menu nasi kotaknya variatif dan semuanya lezat. Keluarga besar saya sangat puas dengan layanan catering ini. Pasti akan pesan lagi untuk acara berikutnya."
    }
  ];

  const StarIcon = ({ filled }) => (
    <svg
      className={`w-5 h-5 ${filled ? "text-yellow-400" : "text-gray-300"}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Apa Kata Pelanggan?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, index) => (
                  <StarIcon key={index} filled={index < testimonial.rating} />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic leading-relaxed">
                "{testimonial.comment}"
              </p>

              <div className="border-t pt-4">
                <p className="font-semibold text-black">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

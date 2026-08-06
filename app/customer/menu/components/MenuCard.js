import Image from "next/image";

export default function MenuCard({ item, onOrder }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <div className="relative h-56 bg-gray-200">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="absolute top-3 right-3 bg-[#FFE600] text-xs font-semibold px-3 py-1 rounded-full">
          {item.badge}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
        <div className="mb-3">
          <p className="text-2xl font-bold text-gray-900">
            Rp {item.price.toLocaleString('id-ID')}
            <span className="text-sm font-normal text-gray-500"> / {item.unit}</span>
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Minimum {item.minOrder} {item.unit}
          </p>
        </div>
        <button
          onClick={() => onOrder(item)}
          className="w-full bg-[#006D33] hover:bg-[#005228] text-white font-semibold py-3 rounded-lg transition-colors"
        >
          Pesan Sekarang
        </button>
      </div>
    </div>
  );
}

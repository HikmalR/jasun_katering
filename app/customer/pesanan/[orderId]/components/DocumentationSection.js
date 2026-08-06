export default function DocumentationSection({ documentation = [] }) {
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const docs = documentation || [];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">🍴</span>
        <h2 className="text-xl font-bold text-gray-900">
          Dokumentasi dari Dapur Kami
        </h2>
      </div>

      {docs.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>Dokumentasi akan muncul saat pesanan Anda sedang diproses</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="group relative overflow-hidden rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                {doc.type === "video" ? (
                  <video
                    src={doc.image}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={doc.image}
                    alt={doc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x300/E5E7EB/6B7280?text=Dapur+Kami";
                    }}
                  />
                )}
              </div>

              <div className="p-4 bg-white">
                {doc.status && (
                  <div className="mb-2">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                      {doc.status}
                    </span>
                  </div>
                )}

                <h3 className="font-semibold text-gray-900 mb-2">
                  {doc.title}
                </h3>

                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{formatTimestamp(doc.timestamp)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

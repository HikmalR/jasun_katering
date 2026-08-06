export default function ProgressStepper({ currentStatus }) {
  const steps = [
    { id: 1, number: "01", name: "Keranjang" },
    { id: 2, number: "02", name: "DP" },
    { id: 3, number: "03", name: "Progress" },
    { id: 4, number: "04", name: "Pelunasan" },
    { id: 5, number: "05", name: "Pengiriman" },
    { id: 6, number: "06", name: "Selesai" },
  ];

  const getStepStatus = (stepId) => {
    const statusMap = {
      "pending_dp": 1,
      "awaiting_dp_verification": 2,
      "dp_verified": 3,
      "in_progress": 3,
      "pending_full": 4,
      "awaiting_full_verification": 4,
      "awaiting_full_payment_verification": 4,
      "full_payment_verified": 5,
      "shipped": 5,
      "out_for_delivery": 5,
      "delivered": 6,
      "completed": 6,
    };

    const currentStepId = statusMap[currentStatus] || 1;

    if (stepId < currentStepId) return "completed";
    if (stepId === currentStepId) return "current";
    return "upcoming";
  };

  return (
    <div className="pt-8 mb-8">
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4">
        <div className="flex items-center gap-2">
          {steps.map((step, index) => {
            const status = getStepStatus(step.id);
            const isCompleted = status === "completed";
            const isCurrent = status === "current";
            const isLast = index === steps.length - 1;

            return (
              <div key={step.id} className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      isCompleted || isCurrent
                        ? "bg-[#006D33] text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {isCompleted ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={`text-sm font-semibold whitespace-nowrap ${
                      isCompleted || isCurrent ? "text-[#006D33]" : "text-gray-600"
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {!isLast && (
                  <div
                    className={`w-8 h-0.5 ${
                      isCompleted ? "bg-[#006D33]" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

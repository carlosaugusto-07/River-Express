export default function OrderOperationalMap() {
  return (
    <div className="absolute inset-0 bg-[#DCEEF5]">
      {/* RIO */}
      <div className="absolute inset-0 bg-[radial-gradient(#b6d6e8_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* ROTA */}
      <svg className="absolute inset-0 w-full h-full">
        <path
          d="M 80 300 Q 200 200 360 160"
          stroke="#ef4444"
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 4"
        />
        <path
          d="M 360 160 Q 520 120 680 90"
          stroke="#2563eb"
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 4"
        />
      </svg>

      {/* BASE */}
      <div className="absolute left-[10%] bottom-[20%]">
        <div className="w-3 h-3 bg-black rounded-full" />
      </div>

      {/* DRONE */}
      <div className="absolute left-[50%] top-[45%] animate-pulse">
        <div className="w-4 h-4 bg-red-600 rounded-full" />
      </div>

      {/* DESTINO */}
      <div className="absolute right-[12%] top-[22%]">
        <div className="w-3 h-3 bg-blue-600 rounded-full" />
      </div>
    </div>
  );
}

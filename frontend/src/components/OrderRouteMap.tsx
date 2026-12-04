export default function OrderRouteMap() {
  return (
    <div className="absolute inset-0">
      {/* ROTA */}
      <svg className="absolute inset-0 w-full h-full">
        <line
          x1="15%"
          y1="80%"
          x2="50%"
          y2="50%"
          stroke="#ef4444"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <line
          x1="50%"
          y1="50%"
          x2="85%"
          y2="20%"
          stroke="#2563eb"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
      </svg>

      {/* BASE */}
      <div className="absolute left-[15%] bottom-[20%] flex flex-col items-center">
        <div className="w-2.5 h-2.5 bg-black rounded-full" />
        <span className="text-[10px] mt-1 text-muted-foreground">
          Base
        </span>
      </div>

      {/* DRONE */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
        <span className="block text-[10px] mt-1 text-center">
          Drone
        </span>
      </div>

      {/* DESTINO */}
      <div className="absolute right-[15%] top-[20%] flex flex-col items-center">
        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
        <span className="text-[10px] mt-1 text-muted-foreground">
          Destino
        </span>
      </div>
    </div>
  );
}

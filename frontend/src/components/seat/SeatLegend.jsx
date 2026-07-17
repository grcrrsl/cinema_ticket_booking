function SeatLegend() {
  return (
    <div className="flex gap-8 mt-10">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-gray-900 rounded"></div>
        <span className="text-white">Available</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-red-600 rounded"></div>
        <span className="text-white">Selected</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-gray-600 rounded"></div>
        <span className="text-white">Reserved</span>
      </div>
    </div>
  );
}

export default SeatLegend;

const TimelineItem = ({ title, timeframe, description }) => {
  return (
    <div className="mb-8 flex hover:bg-gray-800 p-4 rounded-lg transition-all duration-300 transform hover:scale-102">
      <div className="flex flex-col items-center mr-4">
        <div className="w-4 h-4 bg-blue-500 rounded-full transition-all duration-300 hover:bg-blue-400 hover:scale-125"></div>
        <div className="w-0.5 h-full bg-gray-600 transition-colors duration-300 hover:bg-blue-500"></div>
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white transition-colors duration-300 hover:text-blue-400">{title}</h3>
        <p className="text-blue-400 text-sm mb-2 transition-colors duration-300 hover:text-blue-300">{timeframe}</p>
        <p className="text-gray-300 transition-opacity duration-300 hover:opacity-90">{description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;
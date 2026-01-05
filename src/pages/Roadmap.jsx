import TimelineItem from '../components/TimelineItem';
import roadmapData from '../data/roadmapData';

const Roadmap = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Roadmap</h2>
        
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-blue-400">Level-Up (Technical Growth)</h3>
          <div className="space-y-8">
            {roadmapData.levelUp.map((item, index) => (
              <TimelineItem
                key={index}
                title={item.title}
                timeframe={item.timeframe}
                description={item.description}
              />
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-blue-400">Progress toward MSc Biomedical Engineering</h3>
          <div className="space-y-8">
            {roadmapData.mscProgress.map((item, index) => (
              <TimelineItem
                key={index}
                title={item.title}
                timeframe={item.timeframe}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
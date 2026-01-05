import TimelineItem from '../components/TimelineItem';
import experienceData from '../data/experienceData';

const Experience = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <TimelineItem
              key={index}
              title={`${exp.role} at ${exp.organization}`}
              timeframe={exp.timePeriod}
              description={exp.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
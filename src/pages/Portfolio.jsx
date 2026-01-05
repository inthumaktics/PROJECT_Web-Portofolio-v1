import Card from '../components/Card';
import portfolioData from '../data/portfolioData';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.map((project, index) => (
            <Card
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              role={project.role}
              links={project.links}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
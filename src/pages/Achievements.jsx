import achievementsData from '../data/achievementsData';

const Achievements = () => {
  const categories = [
    { key: 'academic', title: 'Academic Achievements' },
    { key: 'organizations', title: 'Organizations & Committees' },
    { key: 'leadership', title: 'Leadership' },
    { key: 'seminars', title: 'Seminars & Trainings' },
    { key: 'publications', title: 'Publications / Essays' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div key={cat.key} className="bg-gray-800 p-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:bg-gray-750">
              <h3 className="text-xl font-semibold text-blue-400 mb-4 transition-colors duration-300 hover:text-blue-300">{cat.title}</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                {achievementsData[cat.key].map((item, index) => (
                  <li key={index} className="transition-colors duration-300 hover:text-white">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
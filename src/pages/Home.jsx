import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Passionate about Web Development and Biomedical Engineering';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const photos = [
    'https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=Photo+1',
    'https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=Photo+2',
    'https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=Photo+3',
    'https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=Photo+4',
    'https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=Photo+5',
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-8 lg:space-y-0 lg:space-x-12">
          {/* Text Section */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl font-bold mb-4 animate-fade-in">Erika Ayu Febrianti</h1>
            <p className="text-xl text-blue-400 mb-4 animate-fade-in animation-delay-200">Information Systems Undergraduate</p>
            <p className="text-lg text-gray-300 mb-8 animate-fade-in animation-delay-400">
              {typedText}<span className="animate-pulse">|</span>
            </p>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 animate-fade-in animation-delay-600">
              Welcome to my portfolio. I am a dedicated student with a keen interest in technology and innovation.
              Explore my projects, experience, and future plans below.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in animation-delay-800">
              <Link
                to="/portfolio"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                View Portfolio
              </Link>
              <Link
                to="/contact"
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-md font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Get In Touch
              </Link>
            </div>
          </div>
          
          {/* Photos Section */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo, index) => (
                <div key={index} className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:rotate-1">
                  <img
                    src={photo}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-32 md:h-40 object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
const Card = ({ title, description, technologies, role, links }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer">
      <h3 className="text-xl font-semibold text-white mb-2 transition-colors duration-300 hover:text-blue-400">{title}</h3>
      <p className="text-gray-300 mb-4 transition-opacity duration-300 hover:opacity-80">{description}</p>
      <p className="text-blue-400 mb-2"><strong>Role:</strong> {role}</p>
      <p className="text-gray-400 mb-4"><strong>Technologies:</strong> {technologies.join(', ')}</p>
      <div className="flex space-x-4">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 transition-all duration-300 transform hover:scale-110 hover:underline"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Card;
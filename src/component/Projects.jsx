
// 4. New Projects Section (Simple layout to show your work)
export default function ProjectsSection  ()  {
  return (
    <section className="bg-white p-10 m-20 text-center border border-gray-200">
      <h2 className="text-3xl font-bold text-gray-900 mb-8"> IETK Collage</h2>

      {/* Container for project cards using Flexbox */}
      <div className="flex flex-wrap justify-center gap-8">
        {/* Project Card 1 */}
        <div className="border border-gray-200 p-6 rounded-lg shadow-sm max-w-sm">
          <h3 className="text-xl font-bold mb-2">Students information</h3>
          <p className="text-gray-600 mb-4">
            An e-commerce web platform for selling spiritual fragrances. Built
            with a custom backend server for seamless transactions.
          </p>
        </div>
        
        {/* Project Card 2 */}
        <div className="border border-gray-200 p-6 rounded-lg shadow-sm max-w-sm">
          <h3 className="text-xl font-bold mb-2">Staff Information</h3>
          <p className="text-gray-600 mb-4">
            An immersive, interactive 3D web portfolio themed around Demon
            Slayer. Built using React, Vite, Tailwind, and React Three Fiber.
          </p>
        </div>
      </div>
    </section>
  );
};
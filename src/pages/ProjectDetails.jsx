import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import projects from '../data/projects';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return <h1 className="text-center mt-20">Project Not Found</h1>;
  }
  // In a real app, fetch data from your MERN backend using the ID
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto px-6 py-20"
    >
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-slate-500 hover:text-purple-600 mb-10"
      >
        <ArrowLeft className="mr-2" size={20} />
        Back to Projects
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h1 className="text-5xl font-bold mb-4">
            {project.title}
          </h1>

          <p className="text-gray-600 mb-6">
            {project.description}
          </p>

          <h2 className="font-semibold mb-3">Features</h2>

          <div className="space-y-3">
            {project.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >
                <CheckCircle className="text-green-500" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="font-semibold mb-3">Technologies</h2>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="bg-purple-600 text-white px-5 py-2 rounded-lg"
            >
              Live Demo
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="border border-purple-600 text-purple-600 px-5 py-2 rounded-lg"
            >
              GitHub
            </a>
          </div>
        </div>

        <div>
          <img
            src={project.image}
            alt={project.title}
            className="rounded-3xl w-full h-96 object-cover"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetails;
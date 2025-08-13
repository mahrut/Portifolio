import React from 'react';
import { sampleProjects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

const ProjectsScreen = () => {
  return (
    <div className="container">
      <h1>My Projects</h1>
      <p className="mt-4">
        Here are some of my recent projects. Each one was carefully crafted to solve specific problems and deliver exceptional user experiences.
      </p>
      <div className="grid grid-2 mt-8">
        {sampleProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsScreen;
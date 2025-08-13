
import React from 'react';
import { AppConstants } from '../data/constants';
import SkillChip from '../components/SkillChip';

const AboutScreen = () => {
  return (
    <div className="container">
      <h1>About Me</h1>
      <div className="grid md:grid-2 mt-8">
        <div className="md:w-3/5">
          <h2>Who I Am</h2>
          <p className="mt-4">
            I am a passionate Flutter developer with a strong focus on creating beautiful, responsive, and user-friendly mobile applications. In mobile development, I have worked on a variety of projects ranging from e-commerce to social networking apps.
          </p>
          <p className="mt-6">
            My approach to development is centered around clean code, intuitive user interfaces, and performance optimization. I believe in creating applications that not only look great but also provide exceptional user experiences.
          </p>
          <p className="mt-6">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through technical articles and tutorials.
          </p>
        </div>
        <div className="md:w-2/5">
          <div>
            <h2>Skills</h2>
            <div className="mt-4 flex flex-wrap">
              {AppConstants.skills.map((skill, index) => (
                <SkillChip key={index} skill={skill} />
              ))}
            </div>
          </div>
          <div className="mt-12">
            <h2>Education</h2>
            <div className="mt-4 space-y-4">
              <div className="education-item">
                <h3 style={{ color: '#01c7e2' }}>Certificate in Programming Fundamentals</h3>
                <p>Udacity</p>
                <p style={{ fontSize: '14px', color: '#8b8b8b' }}>2024</p>
              </div>
              <div className="education-item">
                <h3 style={{ color: '#01c7e2' }}>Bachelor of Software Engineering</h3>
                <p>Debremarkos University</p>
                <p style={{ fontSize: '14px', color: '#8b8b8b' }}>2021 - 2026</p>
              </div>
              <div className="education-item">
                <h3 style={{ color: '#01c7e2' }}>Certificate in Git and GitHub</h3>
                <p>Simplilearn</p>
                <p style={{ fontSize: '14px', color: '#8b8b8b' }}>2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutScreen;

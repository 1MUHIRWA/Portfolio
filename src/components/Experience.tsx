const Experience = () => {
  const experiences = [
    {
      company: "Tech Company Inc.",
      position: "Senior Full-Stack Developer",
      period: "2022 - Present",
      description:
        "Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.",
      achievements: [
        "Led a team of 5 developers to deliver a major e-commerce platform",
        "Improved application performance by 40% through optimization",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
      technologies: ["React", "Node.js", "AWS", "Docker", "PostgreSQL"],
    },
    {
      company: "StartupXYZ",
      position: "Frontend Developer",
      period: "2021 - 2022",
      description:
        "Developed responsive user interfaces and implemented modern web technologies to enhance user experience.",
      achievements: [
        "Built responsive dashboard with real-time data visualization",
        "Reduced bundle size by 30% through code optimization",
        "Implemented accessibility features improving WCAG compliance",
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "Redux", "Jest"],
    },
    {
      company: "Digital Agency",
      position: "Junior Developer",
      period: "2020 - 2021",
      description:
        "Collaborated with design and development teams to create engaging web experiences for various clients.",
      achievements: [
        "Developed 15+ client websites with modern design principles",
        "Collaborated with designers to implement pixel-perfect designs",
        "Maintained 100% client satisfaction rate",
      ],
      technologies: ["JavaScript", "HTML/CSS", "WordPress", "PHP", "MySQL"],
    },
  ];

  return (
    <section
      id="experience"
      className="section-padding bg-secondary-50 dark:bg-secondary-800"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            My professional journey and the valuable experiences that have
            shaped my career.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-secondary-200 dark:bg-secondary-700"></div>

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-secondary-800 z-10"></div>

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-5/12 ${
                    index % 2 === 0
                      ? "md:mr-auto md:pr-8"
                      : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="card">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <h3 className="text-xl font-bold text-secondary-900 dark:text-white">
                        {experience.position}
                      </h3>
                      <span className="text-sm text-primary-600 dark:text-primary-400 font-medium bg-primary-100 dark:bg-primary-900 px-3 py-1 rounded-full">
                        {experience.period}
                      </span>
                    </div>

                    <h4 className="text-lg font-semibold text-secondary-700 dark:text-secondary-300 mb-3">
                      {experience.company}
                    </h4>

                    <p className="text-secondary-600 dark:text-secondary-400 mb-4 leading-relaxed">
                      {experience.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                        Key Achievements:
                      </h5>
                      <ul className="space-y-1">
                        {experience.achievements.map(
                          (achievement, achievementIndex) => (
                            <li
                              key={achievementIndex}
                              className="text-sm text-secondary-600 dark:text-secondary-400 flex items-start"
                            >
                              <span className="text-primary-500 mr-2 mt-1">
                                •
                              </span>
                              {achievement}
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="text-xs bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-secondary-900 dark:text-white">
            Education
          </h3>

          <div className="max-w-2xl mx-auto">
            <div className="card">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <h4 className="text-xl font-bold text-secondary-900 dark:text-white">
                  Bachelor of Computer Science
                </h4>
                <span className="text-sm text-primary-600 dark:text-primary-400 font-medium bg-primary-100 dark:bg-primary-900 px-3 py-1 rounded-full">
                  2016 - 2020
                </span>
              </div>

              <h5 className="text-lg font-semibold text-secondary-700 dark:text-secondary-300 mb-3">
                University of Technology
              </h5>

              <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                Graduated with honors. Specialized in software engineering and
                web development. Completed capstone project on modern web
                application architecture.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Software Engineering",
                  "Web Development",
                  "Database Design",
                  "Algorithms",
                  "Data Structures",
                ].map((subject, index) => (
                  <span
                    key={index}
                    className="text-xs bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 px-2 py-1 rounded"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

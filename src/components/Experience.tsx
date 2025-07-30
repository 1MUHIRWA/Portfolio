const Experience = () => {
  const experiences = [
    {
      company: "AC Group",
      position: "Devops Engineer",
      period: "02/2024 - Present",
      Responsibilities: [
        "Setting up the CI/CD pipeline using tools like GitHub Actions, Docker, and Kubernetes for smoother deployments",
        "To configure Prometheus and Grafana dashboards to monitor service health,latency, and error rates, with alerting integrated into Slack",
        "To Configure ingress controllers (NGINX, Traefik) and TLS termination in Kubernetes clusters to manage external access and improve security posture.",
      ],
      technologies: [
        "Linux",
        "Docker",
        "Shell",
        "Docker",
        "Kubernetes",
        "Terraform",
        "Grafana",
        "AWS",
      ],
    },
    {
      company: "Cars in Rwanda",
      position: "Backend Developer",
      period: "06/2024 - 04/2025",
      Responsibilities: [
        "Design and maintain RESTful APIs and microservices, integrating them with front-end interfaces to support complex business logic.",
        "Write and maintain comprehensive unit, integration, and end-to-end tests to guarantee the reliability, scalability, and quality of applications.",
        "Build server-side logic and databases using Node.js or NestJS, integrating with front-end components.",
        "Fixing bugs and testing for usability and performance.",
      ],
      technologies: ["NestJS", "TypeORM", "PostgreSQL", "Redis", "Typescript"],
    },
    {
      company: "Andela",
      position: "Software Engineer",
      period: "01/2023 - 12/2023",
      Responsibilities: [
        "Develop interactive and responsive user interfaces for web applications",
        "I collaborated with a remote and distributed team to develop the company's internal product",
        "Designed the database structure, deployment pipeline, and the core fundamental structure of the e-commerce platform.",
        "Collaborated with teammates in daily meetings, contributing ideas during sprint planning on the implementation of new features",
      ],
      technologies: [
        "HTML/CSS",
        "ReactJS",
        "Redux",
        "Typescript",
        "TailwindCSS",
        " NodeJS",
        "PostgreSQL",
        "MongoDB",
        "GitHub",
        "Docker",
        "SequelizeORM",
        "QraphQL",
      ],
    },
    {
      company: "HviewTech",
      position: "Frontend Developer",
      period: "12/2022 - 12/2023",
      Responsibilities: [
        "Coordinating and overseeing the progression of software development processes.",
        "Creating tools that improve site interaction regardless of the browser",
        "Adhering to and implementing SEO best practices",
        "Improve and optimize the performance of clients' web applications",
      ],
      technologies: [
        "HTML/CSS",
        "ReactJS",
        "Redux",
        "Typescript",
        "TailwindCSS",
        " NodeJS",
        "PostgreSQL",
        "MongoDB",
        "GitHub",
        "Docker",
        "SequelizeORM",
        "QraphQL",
      ],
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

                    {/* Responsibilities */}
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                        Responsibilities:
                      </h5>
                      <ul className="space-y-1">
                        {experience.Responsibilities.map(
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
                  2014 - 2018
                </span>
              </div>

              <h5 className="text-lg font-semibold text-secondary-700 dark:text-secondary-300 mb-3">
                Kigali independent University
              </h5>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

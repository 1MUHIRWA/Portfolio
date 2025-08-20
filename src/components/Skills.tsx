import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaLinux,
  FaGithub,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNestjs,
  SiGraphql,
  SiShell,
  SiKubernetes,
  SiTerraform,
  SiPostman,
  SiGrafana,
  SiRedis,
  SiMongodb,
  SiPostgresql,
  SiMaterialdesign,
} from "react-icons/si";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        {
          name: "HTML/CSS",
          icon: (
            <div className="flex gap-2">
              <FaHtml5 className="text-orange-500" />
              <FaCss3Alt className="text-blue-500" />
            </div>
          ),
        },
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
        { name: "ReactJS", icon: <FaReact className="text-blue-400" /> },
        {
          name: "NextJS",
          icon: <SiNextdotjs className="text-black dark:text-white" />,
        },
        {
          name: "TypeScript",
          icon: <SiTypescript className="text-blue-600" />,
        },
        {
          name: "TailwindCSS",
          icon: <SiTailwindcss className="text-cyan-500" />,
        },
        {
          name: "Material UI",
          icon: <SiMaterialdesign className="text-blue-600" />,
        },
      ],
    },
    {
      category: "Backend Development",
      skills: [
        {
          name: "NodeJS/Express",
          icon: <FaNodeJs className="text-green-600" />,
        },
        { name: "NestJS", icon: <SiNestjs className="text-red-600" /> },
        { name: "QraphQL", icon: <SiGraphql className="text-pink-600" /> },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql className="text-blue-700" />,
        },
        { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
        { name: "Redis", icon: <SiRedis className="text-red-500" /> },
        { name: "SQL", icon: <FaDatabase className="text-blue-500" /> },
      ],
    },
    {
      category: "Tools & Technologies",
      skills: [
        {
          name: "Git/GitHub",
          icon: (
            <div className="flex gap-2">
              <FaGitAlt className="text-orange-500" />
              <FaGithub className="text-black dark:text-white" />
            </div>
          ),
        },
        { name: "Docker", icon: <FaDocker className="text-blue-500" /> },
        { name: "AWS", icon: <FaAws className="text-orange-500" /> },
        { name: "Linux", icon: <FaLinux className="text-yellow-500" /> },
        { name: "Shell", icon: <SiShell className="text-green-500" /> },
        {
          name: "Kubernetes",
          icon: <SiKubernetes className="text-blue-600" />,
        },
        { name: "Grafana", icon: <SiGrafana className="text-orange-500" /> },
        {
          name: "Terraform",
          icon: <SiTerraform className="text-purple-600" />,
        },
        { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to
            life.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="card">
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">
                {category.category}
              </h3>

              <div className="space-y-4 ">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className="text-xl">{skill.icon}</div>
                        <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                          {skill.name}
                        </span>
                      </div>
                      {/* <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                        {skill.level}%
                      </span> */}
                    </div>
                    {/* <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div> */}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-secondary-900 dark:text-white">
            Other Skills & Interests
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Agile/Scrum",
              "CI/CD",
              "Testing",
              "Performance",
              "SEO",
              "Accessibility",
              "Responsive Design",
              "Progressive Web Apps",
              "Microservices",
              "Redux",
              "Jest",
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-secondary-100 dark:bg-secondary-700 rounded-lg px-4 py-3 text-center hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors duration-200"
              >
                <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Section */}
        <div className="mt-16 text-center">
          <div className="card max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
              Currently Learning
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400 mb-4">
              I'm always expanding my knowledge and staying up-to-date with the
              latest technologies.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Rust", "AI", "Machine Learning", "Blockchain"].map(
                (tech, index) => (
                  <span
                    key={index}
                    className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

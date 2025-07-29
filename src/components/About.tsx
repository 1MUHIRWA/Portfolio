import profilePicture from "../assets/profile.jpeg";

const About = () => {
  return (
    <section
      id="about"
      className="section-padding bg-secondary-50 dark:bg-secondary-800"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          {/* <p className="text-lg text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
            Get to know me better and understand what drives my passion for
            technology and design.
          </p> */}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative z-10">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary-400 to-purple-500 rounded-full flex items-center justify-center text-white text-6xl font-bold">
                <img
                  src={profilePicture}
                  alt="Profile picture"
                  className=" rounded-full"
                />
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-50"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-purple-200 dark:bg-purple-800 rounded-full opacity-50"></div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            {/* <h3 className="text-2xl font-bold text-secondary-900 dark:text-white">
              A passionate developer who loves creating amazing digital
              experiences
            </h3> */}

            <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
              I'm a passionate Software and DevOps Engineer with a Bachelor's
              degree in Computer Science. I love learning new things and
              constantly pushing myself to grow, both personally and
              professionally. Working in multicultural and diverse environments
              energizes me, and I enjoy tackling challenges with an open mind
              and a problem-solving spirit. I'm always excited to contribute to
              meaningful, collaborative projects where I can make a real impact.
            </p>

            {/* <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
              My journey in technology started with curiosity and has evolved
              into a deep love for solving complex problems through elegant
              code. I believe in writing clean, maintainable code and creating
              intuitive user interfaces that make a difference.
            </p> */}

            {/* Key Points */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-secondary-700 dark:text-secondary-300">
                  Frontend Developer
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-secondary-700 dark:text-secondary-300">
                  Backend Developer
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-secondary-700 dark:text-secondary-300">
                  DevOps Engineer
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-secondary-700 dark:text-secondary-300">
                  Team Collaboration
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-700">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  3+
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  20+
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">
                  Projects Completed
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  100%
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">
                  Client Satisfaction
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <a href="#contact" className="btn-primary inline-block">
                Let's Work Together
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

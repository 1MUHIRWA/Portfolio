import { useState, useEffect } from "react";

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const fullName = "Alex Kagame";
  const [displayName, setDisplayName] = useState("");
  const [isTypingName, setIsTypingName] = useState(false);

  const texts = ["Software Engineer", "DevOps Engineer"];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const current = texts[currentText];

    let timeoutId: number | undefined;
    const isAtFullLength = displayText.length === current.length;
    const isAtEmpty = displayText.length === 0;

    setIsTyping(!(isAtFullLength && !isDeleting));

    if (!isDeleting && !isAtFullLength) {
      timeoutId = window.setTimeout(() => {
        setDisplayText(current.slice(0, displayText.length + 1));
      }, 180);
    } else if (!isDeleting && isAtFullLength) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1200);
    } else if (isDeleting && !isAtEmpty) {
      timeoutId = window.setTimeout(() => {
        setDisplayText(current.slice(0, displayText.length - 1));
      }, 120);
    } else if (isDeleting && isAtEmpty) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setCurrentText((prev) => (prev + 1) % texts.length);
      }, 600);
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [displayText, isDeleting, currentText, texts]);

  useEffect(() => {
    setDisplayName("");
    setIsTypingName(true);
    let index = 0;
    const nameInterval = setInterval(() => {
      if (index < fullName.length) {
        setDisplayName(fullName.slice(0, index + 1));
        index++;
      } else {
        setIsTypingName(false);
        clearInterval(nameInterval);
      }
    }, 100);

    return () => clearInterval(nameInterval);
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-secondary-900 dark:to-secondary-800"></div>
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-4 h-4 bg-primary-400 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-secondary-400 rounded-full animate-bounce opacity-50"></div>
        <div className="absolute bottom-20 right-10 w-5 h-5 bg-primary-300 rounded-full animate-pulse opacity-30"></div>
        <div className="absolute top-10 right-10 w-8 h-8 bg-red-500 rounded-full animate-spin opacity-80"></div>
      </div>
      <div
        className="absolute w-96 h-96 bg-gradient-to-r from-primary-400/20 to-purple-400/20 rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      ></div>

      <div className="container-custom relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <p
            className="text-lg text-primary-600 dark:text-primary-400 font-medium mb-4 animate-fade-in"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            Hello, I'm
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold mb-6"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            <span className="gradient-text inline-block">{displayName}</span>
            {isTypingName && <span className="animate-pulse ml-1">|</span>}
          </h1>
          <div
            className="h-12 md:h-16 mb-8 flex items-center justify-center animate-fade-in"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            <h2 className="text-2xl md:text-3xl text-secondary-600 dark:text-secondary-400 font-medium">
              I'm a{" "}
              <span className="text-primary-600 dark:text-primary-400 font-semibold relative">
                {displayText || texts[currentText]}
                {isTyping && <span className="animate-pulse ml-1">|</span>}
              </span>
            </h2>
          </div>
          <p
            className="text-lg md:text-xl text-secondary-600 dark:text-secondary-400 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
          >
            I’m passionate about building clean, intuitive, and user-focused web
            experiences. I enjoy breaking down complex challenges and delivering
            elegant, scalable solutions that add real value
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in"
            style={{ animationDelay: "1s", animationFillMode: "forwards" }}
          >
            <button
              onClick={scrollToContact}
              className="btn-primary text-lg px-8 py-4 relative overflow-hidden group hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
            <button
              onClick={scrollToProjects}
              className="btn-secondary text-lg px-8 py-4 relative overflow-hidden group hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary-300 to-primary-300 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
          <div
            className="flex justify-center space-x-6 animate-fade-in"
            style={{ animationDelay: "1.2s", animationFillMode: "forwards" }}
          >
            {[
              {
                href: "https://github.com/kagame8732",
                icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
              },
              {
                href: "https://www.linkedin.com/in/alex-kagame-097096132/",
                icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
              },
              {
                href: "https://x.com/kagamealex",
                icon: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
              },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300 hover:scale-110 hover:rotate-12 transform"
                style={{ animationDelay: `${1.4 + index * 0.1}s` }}
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

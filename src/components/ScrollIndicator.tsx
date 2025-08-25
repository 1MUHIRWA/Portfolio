import { useState, useEffect } from "react";

const ScrollIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentSection, setCurrentSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Show scroll indicator when not at the very bottom of the page
      // Only hide when user is very close to the bottom (within 100px)
      const isNearBottom = scrollY + windowHeight >= documentHeight - 100;
      setIsVisible(!isNearBottom);

      // Determine current section
      const sections = [
        "home",
        "about",
        "skills",
        "experience",
        "projects",
        "contact",
      ];
      const scrollPosition = scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setCurrentSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToNextSection = () => {
    const sections = [
      "home",
      "about",
      "skills",
      "experience",
      "projects",
      "contact",
    ];
    const currentIndex = sections.indexOf(currentSection);
    const nextIndex = Math.min(currentIndex + 1, sections.length - 1);
    const nextSection = document.getElementById(sections[nextIndex]);

    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Don't show if we're at the very bottom of the page
  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 animate-fade-in"
      style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
    >
      <div className="relative animate-bounce-slow">
        <button
          onClick={scrollToNextSection}
          className="group p-3 rounded-full bg-white/10 dark:bg-secondary-800/10 backdrop-blur-sm hover:bg-white/20 dark:hover:bg-secondary-800/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          aria-label="Scroll to next section"
        >
          <svg
            className="w-6 h-6 text-secondary-400 group-hover:text-primary-600 transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-4 bg-gradient-to-b from-secondary-400 to-transparent animate-pulse"></div>
        </button>
      </div>
    </div>
  );
};

export default ScrollIndicator;

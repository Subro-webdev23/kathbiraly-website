// import React from "react";
// import "./webflow.css";

// const sections = [
//   {
//     title: "Explore the Mountains",
//     image:
//       "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1470&q=80",
//   },
//   {
//     title: "Relax at the Beach",
//     image:
//       "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1470&q=80",
//   },
//   {
//     title: "Adventure Awaits 10",
//     image:
//       "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1470&q=80",
//   },
//   {
//     title: "Adventure Awaits 9",
//     image:
//       "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1470&q=80",
//   },
// ];

// const WebFlow = () => {
//   return (
//     <div className="scroll-container">
//       {sections.map((section, index) => (
//         <section
//           key={index}
//           className="scroll-section relative flex items-center justify-center text-white text-5xl font-bold"
//           style={{
//             backgroundImage: `url(${section.image})`,
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//           }}
//         >
//           <div className=" bg-opacity-40 p-8 rounded">{section.title}</div>
//         </section>
//       ))}
//     </div>
//   );
// };

// export default WebFlow;

import { useState, useEffect, useRef } from "react";

const sections = [
  {
    id: "section0",
    title: "make",
    dynamicText: "Make",
    backgroundImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
  },
  {
    id: "section1",
    title: "very",
    dynamicText: "Very",
    backgroundImage:
      "https://images.unsplash.com/photo-1557672172-298e090bd0f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
  },
  {
    id: "section2",
    title: "simple",
    dynamicText: "Simple",
    backgroundImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
  },
  {
    id: "section3",
    title: "scroll",
    dynamicText: "Scroll",
    backgroundImage:
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
  },
  {
    id: "section4",
    title: "snap",
    dynamicText: "Snap",
    backgroundImage:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
  },
];

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const sectionRefs = useRef([]);
  const observerRef = useRef(null);

  useEffect(() => {
    // Preload background images
    sections.forEach((section) => {
      const img = new Image();
      img.src = section.backgroundImage;
    });

    // Set up Intersection Observer
    const observerOptions = {
      threshold: 0.6,
      rootMargin: "-10% 0px -10% 0px",
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionIndex = sectionRefs.current.indexOf(entry.target);
          if (sectionIndex !== -1) {
            setCurrentSection(sectionIndex);
          }
        }
      });
    }, observerOptions);

    // Observe all sections
    sectionRefs.current.forEach((section) => {
      if (section && observerRef.current) {
        observerRef.current.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    // Keyboard navigation
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        const nextIndex = Math.min(currentSection + 1, sections.length - 1);
        scrollToSection(nextIndex);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIndex = Math.max(currentSection - 1, 0);
        scrollToSection(prevIndex);
      }
    };

    // Enhanced wheel/touch scroll
    const handleWheel = () => {
      if (isScrolling) return;

      setIsScrolling(true);
      setTimeout(() => {
        setIsScrolling(false);
      }, 1000);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("wheel", handleWheel);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("wheel", handleWheel);
    };
  }, [currentSection, isScrolling]);

  const scrollToSection = (index) => {
    const section = sectionRefs.current[index];
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleNavClick = (index) => {
    scrollToSection(index);
  };

  return (
    <div className="scroll-container">
      {/* Fixed Dynamic Text */}
      <div className="dynamic-text" data-testid="dynamic-text">
        {sections[currentSection].dynamicText}
      </div>

      {/* Fixed Navigation */}
      <nav className="nav-links" data-testid="navigation">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => handleNavClick(index)}
            className={`nav-link ${currentSection === index ? "active" : ""}`}
            data-testid={`nav-link-${index}`}
          >
            Link{index + 1}
          </button>
        ))}
      </nav>

      {/* Sections */}
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          ref={(el) => (sectionRefs.current[index] = el)}
          className={`section ${currentSection === index ? "active" : ""}`}
          style={{
            backgroundImage: `url('${section.backgroundImage}')`,
          }}
          data-testid={`section-${index}`}
        >
          <div className="section-content">
            <h1
              className="section-title"
              data-testid={`section-title-${index}`}
            >
              {section.title}
            </h1>
          </div>

          {index < sections.length - 1 && (
            <div
              className="scroll-indicator"
              data-testid={`scroll-indicator-${index}`}
            >
              <div>scroll down</div>
              <div className="arrow-down">↓</div>
            </div>
          )}

          {index === sections.length - 1 && (
            <div
              className="scroll-indicator"
              style={{ opacity: 0.5 }}
              data-testid="end-indicator"
            >
              <div>end of scroll</div>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

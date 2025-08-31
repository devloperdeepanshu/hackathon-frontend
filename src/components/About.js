// Neon Themed About Component
import React, { useEffect, useRef, useState } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef(null);
  const tabContentRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const tabs = [
    {
      title: "Overview",
      content: (
        <div className="text-center max-w-3xl mx-auto text-gray-300">
          <p className="text-lg mb-6">
            Smart Make-A-Thon is a flagship 24-hour hackathon powered by IEM, where
            creativity meets technology in an extraordinary journey of innovation.
          </p>
          <p className="text-lg">
            Innovators, developers, and thinkers collaborate across diverse domains
            to solve real-world challenges and compete for prestigious prizes.
          </p>
        </div>
      )
    },
    {
      title: "Statistics",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { number: "24", label: "Hours of Innovation" },
            { number: "1000+", label: "Participants" },
            { number: "10+", label: "Mentors" },
            { number: "7", label: "Challenge Domains" }
          ].map((item, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-black border border-purple-400"
              style={{
                boxShadow:
                  "0 0 20px rgba(168, 85, 247, 0.8), 0 0 40px rgba(59, 130, 246, 0.6)"
              }}
            >
              <div className="text-4xl font-bold text-purple-300 mb-2 neon-text">
                {item.number}
              </div>
              <div className="font-medium text-gray-300">{item.label}</div>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Mission",
      content: (
        <div className="text-center max-w-3xl mx-auto text-gray-300">
          <p className="text-lg mb-6">
            Our mission is to create a platform where the brightest minds solve
            real-world problems through technology and innovation.
          </p>
          <p className="text-lg">
            We aim to foster a community of innovators passionate about making a
            difference, equipped with skills and resources to turn ideas into reality.
          </p>
        </div>
      )
    }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-black relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2
          className={`text-3xl font-bold text-center mb-4 text-purple-300 transition-all duration-1000 transform neon-text ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ textShadow: "0 0 10px #a855f7, 0 0 20px #3b82f6" }}
        >
          DISCOVER OUR UNIVERSE
        </h2>
        <div
          className={`w-20 h-1 mx-auto mb-12 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
          style={{
            background:
              "linear-gradient(90deg, rgba(168,85,247,1) 0%, rgba(59,130,246,1) 100%)",
            boxShadow: "0 0 20px rgba(168,85,247,0.8), 0 0 40px rgba(59,130,246,0.6)"
          }}
        ></div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="rounded-xl p-1 flex bg-black border border-purple-500 shadow-lg">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeTab === index
                    ? "bg-black text-purple-300 neon-text"
                    : "text-gray-400 hover:text-purple-300"
                }`}
                onClick={() => setActiveTab(index)}
                style={{
                  boxShadow:
                    activeTab === index
                      ? "0 0 15px rgba(168,85,247,0.8), 0 0 30px rgba(59,130,246,0.6)"
                      : "none"
                }}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <TransitionGroup component={null}>
          <CSSTransition
            key={activeTab}
            timeout={500}
            classNames="tab"
            nodeRef={tabContentRef}
          >
            <div
              ref={tabContentRef}
              className="p-8 rounded-2xl border border-purple-500 text-gray-200"
              style={{
                background: "rgba(0,0,0,0.7)",
                boxShadow:
                  "0 0 25px rgba(168,85,247,0.8), 0 0 50px rgba(59,130,246,0.6)",
                minHeight: "300px"
              }}
            >
              {tabs[activeTab].content}
            </div>
          </CSSTransition>
        </TransitionGroup>
      </div>
    </section>
  );
}

export default About;

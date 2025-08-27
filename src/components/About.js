// Updated About component with nodeRef for React 18
import React, { useEffect, useRef, useState } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef(null);
  const tabContentRef = useRef(null); // <-- added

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
        <div className="text-center max-w-3xl mx-auto text-gray-700">
          <p className="text-lg mb-6">
            Smart Make-A-Thon is a flagship 24-hour hackathon powered by IEM, where
            creativity meets technology in an extraordinary journey of innovation.
          </p>
          <p className="text-lg">
            Innovators, developers, and thinkers to solve real-world challenges, collaborate across diverse domains, and
            compete for prestigious prizes in a world-class event designed to inspire, connect, and empower the next generation of
            changemakers.
          </p>
        </div>
      )
    },
    {
      title: "Statistics",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { number: "24", label: "Hours of Innovation", color: "from-purple-500 to-blue-500" },
            { number: "1000+", label: "Participants", color: "from-blue-500 to-purple-500" },
            { number: "10+", label: "Mentors", color: "from-purple-500 to-pink-500" },
            { number: "7", label: "Challenge Domains", color: "from-pink-500 to-purple-500" }
          ].map((item, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl bg-gradient-to-br bg-white border border-purple-200 shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-xl"
              style={{ 
                boxShadow: '0 10px 25px -5px rgba(126, 34, 206, 0.3), 0 5px 10px -5px rgba(126, 34, 206, 0.2)'
              }}
            >
              <div className="text-4xl font-bold text-primary mb-2 transition-transform duration-300 hover:scale-110">
                {item.number}
              </div>
              <div className="font-medium text-gray-700 transition-colors duration-300 hover:text-primary">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Mission",
      content: (
        <div className="text-center max-w-3xl mx-auto text-gray-700">
          <p className="text-lg mb-6">
            Our mission is to create a platform where the brightest minds can come together to solve real-world problems
            through technology and innovation. We believe in the power of collaboration and the potential of young creators
            to shape the future.
          </p>
          <p className="text-lg">
            Through this hackathon, we aim to foster a community of innovators who are passionate about making a difference
            and equipped with the skills and resources to turn their ideas into reality.
          </p>
        </div>
      )
    }
  ];

  return (
    <section id="about" className="py-20 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <h2 className={`text-3xl font-bold text-center mb-4 text-purple-950 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          DISCOVER OUR UNIVERSE
        </h2>
        <div className={`w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
        
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-purple-100 rounded-xl p-1 flex shadow-inner" style={{ boxShadow: '0 4px 6px -1px rgba(126, 34, 206, 0.2)' }}>
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeTab === index 
                    ? 'bg-white text-primary shadow-lg pulse-tab' 
                    : 'text-purple-700 hover:text-primary tab-hover'
                }`}
                onClick={() => setActiveTab(index)}
                style={{
                  boxShadow: activeTab === index ? '0 4px 14px 0 rgba(126, 34, 206, 0.4)' : 'none',
                  transform: activeTab === index ? 'translateY(-2px)' : 'none'
                }}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>
        
        {/* Tab Content with Transition */}
        <TransitionGroup component={null}>
          <CSSTransition
            key={activeTab}
            timeout={500}
            classNames="tab"
            nodeRef={tabContentRef} // <-- added
          >
            <div 
              ref={tabContentRef}   // <-- added
              className="bg-white p-8 rounded-2xl shadow-xl border border-purple-100 float-content"
              style={{ 
                boxShadow: '0 20px 25px -5px rgba(126, 34, 206, 0.2), 0 10px 10px -5px rgba(126, 34, 206, 0.1)',
                minHeight: '300px'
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

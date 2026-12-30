import React, { useState } from 'react';
import './Projects.css';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Projects = () => {
    const [titleRef, titleVisible] = useScrollAnimation();
    const [projectsRef, projectsVisible] = useScrollAnimation();
    
    // Updated projects list with image support
    const [projectList, setProjectList] = useState([
        {
            title: "Weather App",
            description: "Real-time weather information for any city with beautiful UI and animations",
            technologies: "HTML | OpenWeather API | CSS",
            link: "L12/Weather.html",
            type: "web",
            isInternal: true,
            image: "/Weather.png"
        },
        {
            title: "USD to INR Converter",
            description: "Real-time currency converter with live exchange rates",
            technologies: "React | Exchange Rate API | CSS3",
            link: "L12/convert.html",
            type: "web",
            isInternal: true,
            image: "/Currency.png"
        },
        {
            title: "SnapTune",
            description: "Music App",
            technologies: "React JS | Firebase ",
            link: "https://snaptune2005-18.web.app",
            type: "music",
            isInternal: false,
            image: "/SnapTune.png"
        },
        // {
        //     title: "Online Book Store",
        //     description: "",
        //     technologies: "Electron | Chart.js | OpenWeather API",
        //     link: "https://karan-18ds.github.io/Weather-checking1/",
        //     type: "desktop",
        //     isInternal: false,
        //     image: null
        // },
        // {
        //     title: "REST API Service",
        //     description: "High-performance REST API with authentication, rate limiting, and documentation",
        //     technologies: "Express.js | JWT | Redis | Swagger",
        //     link: "https://github.com/yourusername/api-service",
        //     type: "api",
        //     isInternal: false,
        //     image: null
        // },
        // {
        //     title: "2D Platformer Game",
        //     description: "A fun 2D platformer game with multiple levels and character customization",
        //     technologies: "Unity | C# | Blender",
        //     link: "https://github.com/yourusername/platformer-game",
        //     type: "game",
        //     isInternal: false,
        //     image: null
        // },
        {
            title: "Hey Sara",
            description: "",
            technologies: "React | API | CSS | JS",
            link: "https://karan-18ds.github.io/Heysara/",
            type: "ai",
            isInternal: false,
            image: "/Sara.png"
        },

        {
            title: "Blog App",
            description: "Write and share your thoughts with the world",
            technologies: "React JS | Python | FastAPI | CSS | JS",
            link: "https://animated-tanuki-033751.netlify.app/",
            type: "web",
            isInternal: false,
            image: "/blog.png"
        },

        {
            title: "Factorial Calculator",
            description: "Calculate the factorial of a number",
            technologies: "React JS  | Express JS | CSS | JS",
            link: "https://github.com/karan-18ds/factorial-pro.git",
            type: "web",
            isInternal: false,
            image: "/Fact.png"
        },

        {
            title: "MathHub",
            description: "MathHub is a web application that provides a platform for students to learn and practice mathematics",
            technologies: "React JS  | Express JS | CSS | JS",
            link: "https://math-hub-two.vercel.app/",
            type: "web",
            isInternal: false,
            image: "/MathHub.png"
        },
        {
            title: "Smart Expense Tracker",
            description: "A full-stack web application designed specifically for students to track and manage their expenses.",
            technologies: "React JS | Tailwind CSS | Node.js | MongoDB",
            link: "https://smartexpensetrackernew.netlify.app/",
            type: "web",
            isInternal: false,
            image: "/ExpenseTracker.png"
        },
        {
            title: "Campus Market",
            description: "A smart AI-powered college marketplace where students can buy and sell gadgets, books, notes, PYQs, and academic resources, with instant AI listing generation.",
            technologies: "React JS | Node.js | MongoDB | OpenRouter API | Cloudinary",
            link: "https://campus-marketplace-y39x.vercel.app/",
            type: "ai",
            isInternal: false,
            image: "/CampusMarket.png"
        },
        
        
        
        // {
        //     title: "Portfolio Website",
        //     description: "Modern portfolio website with smooth animations and responsive design",
        //     technologies: "React | Framer Motion | Tailwind CSS",
        //     link: "https://github.com/yourusername/portfolio",
        //     type: "custom",
        //     isInternal: false,
        //     image: null
        // }
    ]);


    const renderPreview = (project) => {
        // If project has an image, display it
        if (project.image) {
            return (
                <div className="image-preview">
                    <img 
                        src={project.image} 
                        alt={`${project.title} preview`}
                        className="project-image"
                    />
                </div>
            );
        }

        // Otherwise, show the default preview based on type
        switch (project.type) {
            case 'custom':
                return (
                    <div className="custom-preview">
                        <div className="preview-icon">🚀</div>
                        <div className="preview-text">Project Preview</div>
                    </div>
                );
            case 'web':
                return (
                    <div className="web-preview">
                        <div className="preview-icon">🌐</div>
                        <div className="preview-text">Web App</div>
                    </div>
                );
            case 'mobile':
                return (
                    <div className="mobile-preview">
                        <div className="preview-icon">📱</div>
                        <div className="preview-text">Music Player App</div>
                    </div>
                );
            
                    
            case 'desktop':
                return (
                    <div className="desktop-preview">
                        <div className="preview-icon">💻</div>
                        <div className="preview-text">Desktop App</div>
                    </div>
                );
            case 'api':
                return (
                    <div className="api-preview">
                        <div className="preview-icon">🔌</div>
                        <div className="preview-text">API Service</div>
                    </div>
                );
            case 'game':
                return (
                    <div className="game-preview">
                        <div className="preview-icon">🎮</div>
                        <div className="preview-text">Game</div>
                    </div>
                );
            case 'ai':
                return (
                    <div className="ai-preview">
                        <div className="preview-icon">🤖</div>
                        <div className="preview-text">AI/ML Project</div>
                    </div>
                );
            default:
                return (
                    <div className="custom-preview">
                        <div className="preview-icon">✨</div>
                        <div className="preview-text">Your Project</div>
                    </div>
                );
        }
    };

    const handleProjectClick = (project) => {
        if (project.isInternal) {
            // For internal projects, you can implement navigation logic here
            // For now, we'll just log the route
            console.log(`Navigating to: ${project.link}`);
            // You can implement React Router navigation here
            // navigate(project.link);
        } else {
            // For external projects, open in new tab
            window.open(project.link, '_blank');
        }
    };

    return (
        <div id="projects" className="projects">
            <div ref={titleRef} className={`projects-title ${titleVisible ? 'animate-fade-in-up' : ''}`}>
                <h3>#complete-apps</h3>
            </div>
            <div ref={projectsRef} className={`projects-list ${projectsVisible ? 'animate-fade-in-up' : ''}`}>
                {projectList.map((project, index) => (
                    <div 
                        className={`project-card hover-lift stagger-${(index % 5) + 1}`} 
                        key={index}
                        onClick={() => handleProjectClick(project)}
                        style={{ cursor: project.isInternal ? 'pointer' : 'default' }}
                    >
                        <div className="project-preview">
                            {renderPreview(project)}
                        </div>
                        <div className="project-info">
                            <div className="technologies">{project.technologies}</div>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <div className="project-buttons">
                                <a 
                                    href={project.link} 
                                    className="btn-live" 
                                    target={project.isInternal ? "_self" : "_blank"} 
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <span>Live</span>
                                    <span>↗</span>
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
// Navbar.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";

const Navbar = () => {
  const [scroll, setScroll] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
    { name: "Hire Me", href: "#contact", isButton: true }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Navbar background change on scroll
      if (window.scrollY > 50) setScroll(true);
      else setScroll(false);

      // Active section detection
      const sections = navItems
        .filter(item => !item.isButton)
        .map(item => item.href.substring(1));
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Animation variants
  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 20,
        duration: 0.6 
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        type: "spring",
        stiffness: 100
      }
    })
  };

  const mobileMenuVariants = {
    hidden: { 
      opacity: 0, 
      x: "100%",
      transition: { type: "tween", duration: 0.3 }
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: "tween", duration: 0.3 }
    },
    exit: { 
      opacity: 0, 
      x: "100%",
      transition: { type: "tween", duration: 0.3 }
    }
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scroll ? "blur" : ""}`}
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo */}
        <motion.div 
          className="nav-logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a href="#home" onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}>
            <span className="logo-text"><u>debugwithcode</u></span>
            <span className="logo-dot">.</span>
          </a>
        </motion.div>

        {/* Desktop Navigation Links */}
        <ul className="nav-links">
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              custom={index}
              variants={linkVariants}
              initial="hidden"
              animate="visible"
              className={`${activeSection === item.href.substring(1) ? "active" : ""} ${
                item.isButton ? "hire-me-btn" : ""
              }`}
              onClick={() => handleNavClick(item.href)}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={!item.isButton ? { scale: 1.05, y: -2 } : {}}
              whileTap={!item.isButton ? { scale: 0.98 } : {}}
            >
              {!item.isButton && (
                <motion.span
                  className="link-glow"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: hoveredIndex === index ? 0.2 : 0,
                    scale: hoveredIndex === index ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
              {item.name}
              {!item.isButton && (
                <motion.div
                  className="link-underline"
                  initial={{ scaleX: 0 }}
                  animate={{ 
                    scaleX: activeSection === item.href.substring(1) ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <motion.div 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            className={`menu-icon ${mobileMenuOpen ? "open" : ""}`}
          >
            <span className="menu-line top"></span>
            <span className="menu-line middle"></span>
            <span className="menu-line bottom"></span>
          </motion.div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="mobile-menu-container">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  className={`mobile-nav-item ${item.isButton ? "mobile-hire-btn" : ""}`}
                  onClick={() => handleNavClick(item.href)}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="mobile-nav-text">{item.name}</span>
                  {!item.isButton && (
                    <motion.span 
                      className="mobile-nav-arrow"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
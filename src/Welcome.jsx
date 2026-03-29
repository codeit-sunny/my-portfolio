import { motion, useAnimation, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

const Welcome = ({ onComplete }) => {
  const controls = useAnimation();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Parallax effect for background
  const backgroundX = useTransform(mouseX, [-500, 500], [-50, 50]);
  const backgroundY = useTransform(mouseY, [-500, 500], [-50, 50]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const welcomeText = "Welcome in Sunny Era";
  
  // Generate random particles
  const particles = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 5 + 1,
    angle: Math.random() * Math.PI * 2,
    speed: Math.random() * 50 + 20,
  }));

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(circle at 50% 50%, #0a0a0a 0%, #000000 100%)",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      {/* Animated Background Particles with Orbital Motion */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, #ff7a00, #ffb347)`,
            boxShadow: `0 0 ${particle.size * 2}px rgba(255, 122, 0, 0.6)`,
            left: particle.x,
            top: particle.y,
          }}
          animate={{
            x: [
              particle.x,
              particle.x + Math.cos(particle.angle) * particle.speed,
              particle.x,
            ],
            y: [
              particle.y,
              particle.y + Math.sin(particle.angle) * particle.speed,
              particle.y,
            ],
            scale: [1, 1.5, 1],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
            delay: particle.id * 0.05,
          }}
        />
      ))}

      {/* Parallax Background Effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          x: backgroundX,
          y: backgroundY,
        }}
      >
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255, 122, 0, 0.15), transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Rotating Ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          border: "2px solid rgba(255, 122, 0, 0.3)",
          borderRadius: "50%",
        }}
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          border: "2px solid rgba(255, 179, 71, 0.2)",
          borderRadius: "50%",
        }}
        animate={{
          rotate: -360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 15, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center px-4"
        initial={{ scale: 0.5, opacity: 0, rotateY: 90 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{
          duration: 1,
          type: "spring",
          stiffness: 100,
          damping: 15,
        }}
      >
        {/* 3D Flip Text */}
        <div className="mb-8 perspective-[1000px]">
          {welcomeText.split("").map((char, index) => (
            <motion.span
              key={index}
              custom={index}
              initial={{ opacity: 0, rotateX: -90, y: 50 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{
                delay: index * 0.03,
                duration: 0.6,
                type: "spring",
                stiffness: 150,
              }}
              className="inline-block text-4xl md:text-6xl lg:text-7xl font-bold"
              style={{
                background: "linear-gradient(135deg, #ff7a00 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                transformStyle: "preserve-3d",
              }}
              whileHover={{
                scale: 1.2,
                rotateX: 15,
                transition: { duration: 0.2 },
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        {/* Animated Tagline */}
        <motion.div
          className="overflow-hidden h-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.p
            className="text-lg md:text-xl text-gray-300"
            animate={{
              y: [20, 0, -20],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.span
              animate={{
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block mr-2"
            >
              ✨
            </motion.span>
            Your journey begins here
            <motion.span
              animate={{
                rotate: [0, -15, 15, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.75,
              }}
              className="inline-block ml-2"
            >
              ✨
            </motion.span>
          </motion.p>
        </motion.div>

        {/* Animated Button */}
        <motion.button
          className="mt-12 px-8 py-3 rounded-full font-semibold text-black relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #ff7a00 0%, #ffb347 100%)",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(255, 122, 0, 0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onComplete && onComplete()}
        >
          <motion.span
            className="relative z-10 flex items-center gap-2"
            whileHover={{ x: 5 }}
          >
            Enter Portfolio
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.span>
          <motion.div
            className="absolute inset-0 bg-white"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
            style={{ opacity: 0.2 }}
          />
        </motion.button>
      </motion.div>

      {/* Floating Elements */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`floating-${i}`}
          className="absolute"
          style={{
            width: 20 + i * 10,
            height: 20 + i * 10,
            border: `2px solid rgba(255, 122, 0, ${0.2 - i * 0.02})`,
            borderRadius: "50%",
            top: `${20 + i * 10}%`,
            left: `${10 + i * 15}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i,
          }}
        />
      ))}

      {/* Progress Bar */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-48 h-1 rounded-full overflow-hidden"
        style={{
          background: "rgba(255, 122, 0, 0.2)",
        }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #ff7a00, #ffb347)",
          }}
          animate={{
            width: ["0%", "100%", "0%"],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default Welcome;
import { motion } from "framer-motion";

const shapes = [
  { size: 300, x: "10%", y: "20%", color: "bg-primary/20", delay: 0 },
  { size: 200, x: "70%", y: "10%", color: "bg-accent/15", delay: 2 },
  { size: 250, x: "80%", y: "60%", color: "bg-primary/10", delay: 4 },
  { size: 180, x: "20%", y: "70%", color: "bg-accent/10", delay: 1 },
  { size: 150, x: "50%", y: "40%", color: "bg-primary/15", delay: 3 },
];

const FloatingShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {shapes.map((shape, i) => (
      <motion.div
        key={i}
        className={`floating-shape ${shape.color}`}
        style={{
          width: shape.size,
          height: shape.size,
          left: shape.x,
          top: shape.y,
        }}
        animate={{
          y: [0, -30, 15, 0],
          x: [0, 10, -10, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 8,
          delay: shape.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default FloatingShapes;

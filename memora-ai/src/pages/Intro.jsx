import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Intro() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/home");
    }, 2500);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="h-screen bg-black flex items-center justify-center overflow-hidden"
    >
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, scale: 1.05 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold text-white flex items-center gap-3 drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"
      >
        Memora AI

        <motion.span
          initial={{ x: 0, y: 0, rotate: 0 }}
          animate={{ x: 200, y: -200, rotate: 20, opacity: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          🚀
        </motion.span>
      </motion.h1>
    </motion.div>
  );
}

export default Intro;
import { MotionConfig, motion } from "framer-motion"
import styles from './nav.module.css'

const BurgerButton = ({ isOpen }) => {
    return (
      <MotionConfig transition={{ duration: 0.5, ease: "easeInOut" }}>
        <motion.button
          initial={false}
          animate={isOpen ? "open" : "closed"}
          className="relative h-20 w-20 rounded-full bg-white/0 transition-colors hover:bg-white/20"
        >
          <motion.span
            variants={bars.top}
            className="absolute h-1 w-10 bg-black"
            style={{ y: "-50%", left: "50%", x: "-50%", top: "35%" }}
          />
          <motion.span
            variants={bars.middle}
            className="absolute h-1 w-10 bg-black"
            style={{ left: "50%", x: "-50%", top: "50%", y: "-50%" }}
          />
          <motion.span
            variants={bars.bottom}
            className="absolute h-1 w-5 bg-black"
            style={{ x: "-80%", y: "50%", bottom: "35%", left: "calc(50% + 10px)" }}
          />
        </motion.button>
      </MotionConfig>
    )
}
  

const bars = {
  top: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      top: ["35%", "50%", "50%"],
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      top: ["50%", "50%", "35%"],
    },
  },
  middle: {
    open: {
      rotate: ["0deg", "0deg", "-45deg"],
    },
    closed: {
      rotate: ["-45deg", "0deg", "0deg"],
    },
  },
  bottom: {
    open: {
      rotate: ["0deg", "0deg", "45deg"],
      bottom: ["35%", "50%", "50%"],
      left: "57%",
    },
    closed: {
      rotate: ["45deg", "0deg", "0deg"],
      bottom: ["50%", "50%", "35%"],
      left: "calc(50% + 10px)",
    },
  },
}

export const NavButton = ({ isOpen, toggleMenu }) => {
    return (
      <div className={styles.navButton} onClick={toggleMenu}>
        <BurgerButton isOpen={isOpen} />
      </div>
    )
}  
import { motion } from "framer-motion";
import "./Reveal2025Gift.css";

const Reveal2025Gift = ({ onReveal }) => {
    return (
        <section className="reveal-2025">
            <motion.div
                className="reveal-2025-container"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
            >
                <motion.span
                    className="year"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    2026
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    There’s one more thing… 🎁
                </motion.h1>

                <motion.p
                    className="reveal-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    This year, I wanted your birthday to feel
                    a little more us, a little more special.
                </motion.p>

                <motion.button
                    className="reveal-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onReveal}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    Reveal This Year’s Birthday Gift 💖
                </motion.button>
            </motion.div>
        </section>
    );
};

export default Reveal2025Gift;

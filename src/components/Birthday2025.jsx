import { motion } from "framer-motion";
import "./Birthday2025.css";

const Birthday2025 = () => {
    return (
        <section className="birthday-2025">
            <motion.div
                className="birthday-2025-container"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
            >
                {/* Year */}
                <motion.span
                    className="year"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    2025
                </motion.span>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    This year felt a little different ✨
                </motion.h1>

                {/* Iframe Wrapper */}
                <motion.div
                    className="iframe-wrapper"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    <iframe
                        src="https://give-me-something.vercel.app/"
                        title="Our Memory Site"
                        loading="lazy"
                    ></iframe>
                </motion.div>

                {/* Bottom Question */}
                <motion.p
                    className="memory-question"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                >
                    Do you remember this site from our last year’s memories? 💭❤️
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Birthday2025;

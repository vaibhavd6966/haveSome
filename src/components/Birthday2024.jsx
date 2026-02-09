import { motion } from "framer-motion";
import "./Birthday2024.css";

const Birthday2024 = () => {
    return (
        <section className="birthday-2024">
            <motion.div
                className="birthday-2024-container"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
            >
                <motion.span
                    className="year"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    2024
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    Do you remember your last birthday?
                </motion.h1>

                <motion.p
                    className="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    Being with you, celebrating you, made it unforgettable.
                    I still cherish the fun, the laughter, and every little moment.
                </motion.p>

                <motion.p
                    className="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    And yes, I was late — I’m sorry for that.
                    But every second with you was perfect.
                </motion.p>

                <motion.p
                    className="text highlight"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    You mean the world to me, and I just want to keep making you feel
                    as special as you truly are. ❤️
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Birthday2024;

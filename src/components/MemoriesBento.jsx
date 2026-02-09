import { motion } from "framer-motion";
import "./MemoriesBento.css";

const MemoriesBento = () => {
    return (
        <section className="bento">
            <motion.div
                className="bento-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                {/* Card 1 - Image */}
                <motion.div className="card image tall" whileHover={{ scale: 1.02 }}>
                    <img src="/images/memory1.png" alt="Us Together" />
                </motion.div>

                {/* Card 2 - Romantic */}
                <motion.div className="card text soft" whileHover={{ scale: 1.02 }}>
                    <p>
                        If loving you was a job,
                        I’d still show up early
                        and stay late—
                        every single day. 💕
                    </p>
                </motion.div>

                {/* Card 3 - Image */}
                <motion.div className="card image" whileHover={{ scale: 1.02 }}>
                    <img src="/images/memory2.png" alt="Our Memory" />
                </motion.div>

                {/* Card 4 - Motivational */}
                <motion.div className="card text strong" whileHover={{ scale: 1.02 }}>
                    <p>
                        Never forget this—
                        you are stronger than you think,
                        braver than you feel,
                        and always enough. 🌸
                    </p>
                </motion.div>

                {/* Card 5 - Image */}
                <motion.div className="card image wide" whileHover={{ scale: 1.02 }}>
                    <img src="/images/memory3.png" alt="Us Smiling" />
                </motion.div>

                {/* Card 6 - Flirty */}
                <motion.div className="card text flirty" whileHover={{ scale: 1.02 }}>
                    <p>
                        Not to flex or anything…
                        but if being cute was a competition,
                        you’d win without even trying 😉
                    </p>
                </motion.div>

                {/* Card 7 - Motivational */}
                <motion.div className="card text soft" whileHover={{ scale: 1.02 }}>
                    <p>
                        Chase your dreams fearlessly.
                        I’ll always be right here—
                        cheering the loudest for you. 💫
                    </p>
                </motion.div>

                {/* Card 8 - Image */}
                <motion.div className="card image" whileHover={{ scale: 1.02 }}>
                    <img src="/images/memory.png" alt="Our Love" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default MemoriesBento;

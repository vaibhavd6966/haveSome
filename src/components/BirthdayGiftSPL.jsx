import { motion } from "framer-motion";
import "./BirthdayGiftSPL.css";

const BirthdayGiftSPL = () => {
    return (
        <section className="gift-spl">

            {/* SECTION 1 */}
            <motion.div
                className="gift-section"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="gift-image">
                    <img src="/images/firsti.png" alt="Special Gift 1" />
                </div>

                <div className="gift-text">
                    <h2>Just SPL ✨</h2>
                    <p>
                        This is just special,
                        exactly the way <strong>you</strong> are.
                        Fully customized, thoughtfully made,
                        and forever my favorite—
                        just like you.
                    </p>
                </div>
            </motion.div>

            {/* SECTION 2 */}
            <motion.div
                className="gift-section reverse"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
            >
                <div className="gift-image">
                    <img src="/images/two.png" alt="Special Gift 2" />
                </div>

                <div className="gift-text">
                    <h2>Soft & Cute 🧸</h2>
                    <p>
                        This is just as cute
                        as your birthday feels on Teddy Day—
                        warm, soft, and full of love.
                        The kind of cute that makes you smile
                        without even realizing it.
                    </p>
                </div>
            </motion.div>

            {/* SECTION 3 */}
            <motion.div
                className="gift-section"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
            >
                <div className="gift-image">
                    <img src="/images/three.png" alt="Special Gift 3" />
                </div>

                <div className="gift-text">
                    <h2>My Favorite 💖</h2>
                    <p>
                        This is just as cute,
                        just as special,
                        and definitely my favorite—
                        because it carries the nickname
                        that I gave you.
                        And that will always be close to my heart.
                    </p>
                </div>
            </motion.div>

        </section>
    );
};

export default BirthdayGiftSPL;

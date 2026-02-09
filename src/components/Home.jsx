import { motion } from "framer-motion";
import "./Home.css";

const Home = ({ onContinue }) => {
    return (
        <section className="home">
            <div className="home-container">

                {/* LEFT TEXT */}
                <motion.div
                    className="home-text"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >



                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        HAPPY <br />
                        BIRTHDAY! <br />
                        &lt;3
                    </motion.h1>

                    <motion.button
                        className="continue-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onContinue}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        Tap to Continue 💖
                    </motion.button>
                </motion.div>

                {/* RIGHT IMAGE */}
                <motion.div
                    className="home-image-wrapper"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <div className="image-frame">
                        <motion.img
                            src="../public/images/rose.png"
                            alt="Birthday Roses"
                            className="rose-img"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 3 }}
                        />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Home;

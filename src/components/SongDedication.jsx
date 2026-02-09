import { motion } from "framer-motion";
import "./SongDedication.css";

const SongDedication = () => {
    return (
        <section className="song">
            <motion.div
                className="song-container"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
            >
                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    A Song Just for You 🎧💖
                </motion.h1>

                {/* Intro Text */}
                <motion.p
                    className="song-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    Some songs don’t just play…
                    they remind me of you.
                    Your smile, your warmth,
                    and every quiet moment we share.
                </motion.p>

                {/* Song Embed */}
                <motion.div
                    className="song-embed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    {/* Replace src with your song link */}
                    <iframe
                        src="https://www.youtube.com/embed/8PTOkwze0Vw?si=1PsPqmyJx87K4Q9L"
                        title="Song for You"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    ></iframe>
                </motion.div>

                {/* Dedication */}
                <motion.p
                    className="song-dedication"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    Every time this song plays,
                    just know someone out there
                    is thinking of you…
                    and smiling. ❤️
                </motion.p>
            </motion.div>
        </section>
    );
};

export default SongDedication;

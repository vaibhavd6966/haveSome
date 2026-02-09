import { motion } from "framer-motion";
import "./FirstBirthdayMemory.css";

const FirstBirthdayMemory = () => {
    return (
        <section className="first-birthday">
            <div className="first-birthday-container">

                {/* LEFT IMAGE */}
                <motion.div
                    className="memory-image"
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="/memories/first-birthday.jpg"
                        alt="First Birthday Together"
                    />
                </motion.div>

                {/* RIGHT TEXT */}
                <motion.div
                    className="memory-text"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <h2>Do you remember this? 💭</h2>

                    <p>
                        Do you remember how we celebrated your birthday in <strong>2023</strong>?
                        The smiles, the little chaos, the excitement in the air.
                        And that surprise gift…
                        yeah, the one you already knew about
                        but still acted surprised for me 🥹❤️
                    </p>

                    <p>
                        That day didn’t feel like just a celebration.
                        It felt like a **promise**—
                        that every birthday after this
                        would be ours to make special together.
                    </p>
                </motion.div>

            </div>
        </section>
    );
};

export default FirstBirthdayMemory;

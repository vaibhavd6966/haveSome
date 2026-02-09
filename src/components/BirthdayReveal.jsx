import { motion } from "framer-motion";

const BirthdayReveal = () => {
    return (
        <motion.div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#ffe5ec",
                flexDirection: "column",
                textAlign: "center",
                padding: "20px"
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <h1>Happy Birthday 🎂💖</h1>
            <p>This page is just the beginning…</p>
        </motion.div>
    );
};

export default BirthdayReveal;

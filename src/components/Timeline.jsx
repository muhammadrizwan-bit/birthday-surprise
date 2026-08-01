import "../components/Timeline.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/gift/img1.jpeg";
import img2 from "../assets/memory/img11.jpeg";
import img3 from "../assets/memory/img2.jpeg";
import img4 from "../assets/gift/img2.jpeg";
import img5 from "../assets/memory/img7.jpeg";

const timelineData = [
  {
    year: "2003",
    title: "A Beautiful Beginning 👶",
    image: img1,
    text: "A wonderful person came into this world on 2nd August, bringing happiness to everyone around her.",
  },
  {
    year: "Childhood",
    title: "Little Princess 🌸",
    image: img2,
    text: "Every little smile, every little dream, and every innocent moment slowly shaped the amazing person you are today.",
  },
  {
    year: "School Life",
    title: "Growing Strong 📚",
    image: img3,
    text: "Learning, making friends, and creating countless memories that became part of your beautiful journey.",
  },
  {
    year: "Today",
    title: "Happy Birthday 🎂",
    image: img4,
    text: "Another year, another chapter, and another chance to smile brighter than ever before. May this year bring endless joy.",
  },
  {
    year: "Future",
    title: "Your Dreams ✨",
    image: img5,
    text: "May every goal become reality, every wish find its way, and every tomorrow be even more beautiful than today.",
  },
];

export default function Timeline() {
  const navigate = useNavigate();

  const onContinue = () => {
    navigate("/gallery");
  };
  return (
    <section className="timeline-section">
      <motion.h1
        className="timeline-heading"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        🌸 Your Beautiful Journey 🌸
      </motion.h1>

      <div className="timeline">
        {timelineData.map((item, index) => (
          <motion.div
            className={`timeline-container ${
              index % 2 === 0 ? "left" : "right"
            }`}
            key={index}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -100 : 100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="content">
              <img
                src={item.image}
                alt={item.title}
                className="timeline-image"
              />

              <span className="year">{item.year}</span>

              <h2>{item.title}</h2>

              <p>{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <button onClick={onContinue}>Continue ❤️</button>
    </section>
  );
}

import "../components/MemorySlider.css";
import { motion } from "framer-motion";

import img1 from "../assets/memory/img5.jpeg";
import img2 from "../assets/memory/img6.jpeg";
import img3 from "../assets/memory/img10.jpeg";
import img4 from "../assets/memory/img1.jpeg";
import img5 from "../assets/memory/img7.jpeg";
import img6 from "../assets/memory/img9.jpeg";
import img7 from "../assets/memory/img2.jpeg";
import img8 from "../assets/memory/img4.jpeg";
import img9 from "../assets/memory/img11.jpeg";
import img10 from "../assets/memory/img3.jpeg";
import img11 from "../assets/memory/img8.jpeg";
// import img10 from "../assets/img6.jpg";
import { useNavigate } from "react-router-dom";

const memories = [
  {
    image: img1,
    title: "Murree Trip 2022 🏔️",
    desc: "A journey filled with fresh mountain air, beautiful views, and moments that turned into memories worth keeping forever.",
  },
  {
    image: img2,
    title: "Eid Celebration 2023 🌙",
    desc: "A day filled with happiness, traditional outfits, warm smiles, and the joyful spirit that makes Eid so special.",
  },
  {
    image: img3,
    title: "First Day at University 2023 🎓",
    desc: "Every great journey begins with a single step. This day marked the beginning of new dreams, new friendships, and countless opportunities.",
  },
  {
    image: img4,
    title: "Brother's Barat 💐",
    desc: "A memorable celebration surrounded by family, laughter, traditions, and unforgettable moments shared with loved ones.",
  },
  {
    image: img5,
    title: "Walima Celebration ✨",
    desc: "An elegant day full of happiness, beautiful smiles, heartfelt wishes, and precious family memories that will always be remembered.",
  },
  {
    image: img6,
    title: "Another Murree Adventure ❄️",
    desc: "Returning to the mountains felt like revisiting a place where every breeze carried peace and every view created another beautiful memory.",
  },
  {
    image: img7,
    title: "First Glasses Look 🤓",
    desc: "Sometimes a small change creates a completely new style. That first look with glasses became one of the most memorable moments.",
  },
  {
    image: img8,
    title: "Wedding Celebration 💖",
    desc: "A day filled with lights, laughter, beautiful dresses, family gatherings, and moments that made everyone smile together.",
  },
  {
    image: img9,
    title: "Smelling the Flowers 🌸",
    desc: "Standing beside the flowers, you looked like a part of nature itself—calm, graceful, and as beautiful as the garden around you.",
  },
  {
    image: img10,
    title: "The First time Angry Look 😄",
    desc: "Even that serious expression became a memorable moment. It quietly reminded me that every emotion becomes part of life's beautiful story.",
  },
  {
    image: img11,
    title: "Happy Birthday 🎂",
    desc: "Today celebrates another wonderful year of your journey. May every dream find its way, every smile grow brighter, and every new beginning bring endless happiness.",
  },
];

export default function MemorySlider() {
  const navigate = useNavigate();
  const onContinue = () => {
    navigate("/celebrates");
  };
  return (
    <section className="memory-section">
      <div className="memory-bg one"></div>
      <div className="memory-bg two"></div>

      <motion.h1
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        📸 Your Beautiful Memories
      </motion.h1>

      <div className="slider">
        <div className="slide-track">
          {[...memories, ...memories].map((item, index) => (
            <div className="memory-card" key={index}>
              <div className="image-box">
                <img className="blur-bg" src={item.image} alt="" />
                <img className="main-img" src={item.image} alt="" />
              </div>

              <div className="memory-content">
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="continue-btn" onClick={onContinue}>
        Continue ❤️
      </button>
    </section>
  );
}

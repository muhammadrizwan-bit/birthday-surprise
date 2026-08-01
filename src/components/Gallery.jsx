import "../components/Gallery.css";
import { motion } from "framer-motion";

import img1 from "../assets/posing/img1.jpeg";
import img2 from "../assets/posing/img2.jpeg";
import img3 from "../assets/posing/img3.jpeg";
import img4 from "../assets/posing/img4.jpeg";
import img5 from "../assets/posing/img5..jpeg";
import img6 from "../assets/posing/img6.jpeg";
import img7 from "../assets/posing/img7.jpeg";
import img8 from "../assets/posing/img8.jpeg";
import img9 from "../assets/posing/img9.jpeg";
import img10 from "../assets/posing/img10.jpeg";
import img11 from "../assets/posing/img11.jpeg";
import img12 from "../assets/posing/img12.jpeg";
import img13 from "../assets/posing/img13.jpeg";
import img14 from "../assets/posing/img14.jpeg";
import img15 from "../assets/posing/img15.jpeg";

import { useNavigate } from "react-router-dom";

const gallery = [
  { img: img1, direction: { x: -250, y: 0 } },
  { img: img2, direction: { x: 250, y: 0 } },
  { img: img3, direction: { x: 0, y: -250 } },
  { img: img4, direction: { x: 0, y: 250 } },
  { img: img5, direction: { x: -250, y: -250 } },
  { img: img6, direction: { x: 70, y: 250 } },
  { img: img7, direction: { x: -30, y: 250 } },
  { img: img8, direction: { x: 250, y: -60 } },
  { img: img9, direction: { x: 40, y: -70 } },
  { img: img10, direction: { x: 120, y: 100 } },
  { img: img11, direction: { x: -60, y: 170 } },
  { img: img12, direction: { x: 250, y: 250 } },
  { img: img13, direction: { x: -30, y: -150 } },
  { img: img14, direction: { x: -250, y: -30 } },
  { img: img15, direction: { x: 250, y: 250 } },
];

export default function Gallery() {

 const navigate  = useNavigate()
    const onContinue = ()=>{
    navigate("/memory-slider")

    }
  return (
    <section className="gallery-section">

      <div className="blur blur1"></div>
      <div className="blur blur2"></div>

      <motion.h1
        initial={{ opacity: 0, y: -70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        📸 Beautiful Memories
      </motion.h1>

      <motion.p
        className="gallery-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: .5 }}
      >
        Every picture carries a beautiful memory worth remembering.
      </motion.p>

      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <motion.div
            key={index}
            className="gallery-card"
            initial={{
              opacity: 0,
              x: item.direction.x,
              y: item.direction.y,
              rotate: 15,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
            }}
            transition={{
              duration: 1,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
          >
            <img src={item.img} alt="" />
          </motion.div>
        ))}
      </div>
         <button
        className="continue-btn"
        onClick={onContinue}
      >
        Continue ❤️
      </button>
    </section>
  );
}
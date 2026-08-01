import { useState } from "react";
import "../components/GiftBox.css";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";


import pic1 from "../assets/gift/img2.jpeg";
import pic2 from "../assets/gift/img1.jpeg";
import pic3 from "../assets/memory/img1.jpeg";
import pic4 from "../assets/memory/img4.jpeg";
import pic5 from "../assets/memory/img5.jpeg";

// const images = [pic1, pic2, pic3];

const images = [pic1,pic2,pic3,pic4,pic5];

export default function GiftBox() {
  const [opened, setOpened] = useState(false);
  const [image, setImage] = useState("");
  const  navigate = useNavigate()
  const onContinue =()=>{
   navigate("/final-message")

  }

  

  const openGift = () => {
    if (opened) return;

    const randomImage =
      images[Math.floor(Math.random() * images.length)];

    setImage(randomImage);
    setOpened(true);
  };

  return (
    <div className="gift-page">

      <div className="bg-circle c1"></div>
      <div className="bg-circle c2"></div>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🎁 A Small Surprise For You 🎁
      </motion.h1>

      <motion.div
        className="gift-box"
        animate={{
          rotate: opened ? 0 : [-1, 3, -1],
        }}
        transition={{
          duration: 1,
          repeat: opened ? 0 : Infinity,
        }}
      >
        <div className={`gift-lid ${opened ? "open" : ""}`}></div>
        <div className="gift-body"></div>

        <AnimatePresence>
          {opened && (
            <motion.img
              src={image}
              alt="gift"
              className="gift-image"
              initial={{
                y: 40,
                scale: 0,
                opacity: 0,
              }}
              animate={{
                y: -100,
                scale: 1,
                opacity: 1,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {!opened ? (
        <button className="gift-btn" onClick={openGift}>
          Open Gift 🎁
        </button>
      ) : (
        <button
          className="continue-btn"
          onClick={onContinue}
        >
          Continue ❤️
        </button>
      )}
    </div>
  );
}
import { useState } from "react";
import "./BirthdayCake.css";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useNavigate } from "react-router-dom";
import birthdayAudio from "../assets/audio/audio.mpeg";

export default function BirthdayCake() {
  const [blown, setBlown] = useState(false);
      const navigate = useNavigate()


  const [showConfetti, setShowConfetti] = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const onContinue =()=>{
    navigate("/birthday-celebration")
  }

  const blowCandles = () => {
    setBlown(true);

    // play your own audio
    const audio = new Audio(birthdayAudio);
    audio.play().catch(() => {});

    // Confetti after 0.5 sec
    setTimeout(() => {
      setShowConfetti(true);
    }, 500);

    // Balloons after 1.5 sec
    setTimeout(() => {
      setShowBalloons(true);
    }, 1500);

    // Fireworks after 2.5 sec
    setTimeout(() => {
      setShowFireworks(true);
    }, 2500);

    // Message after 3 sec
    setTimeout(() => {
      setShowMessage(true);
    }, 3000);

    // Continue button after 6 sec
    setTimeout(() => {
      setShowContinue(true);
    }, 6000);
  };

  return (
    <div className="cake-page">
      {/* CONFETTI */}

      {showConfetti && <Confetti recycle={false} numberOfPieces={250} />}

      <div className="bg bg1"></div>
      <div className="bg bg2"></div>

      {/* BALLOONS */}

      {showBalloons && (
        <div className="balloons">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={`balloon b${i}`}></div>
          ))}
        </div>
      )}

      {/* FIREWORKS */}

      {showFireworks && (
        <div className="fireworks">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}

      <motion.h1
        initial={{
          opacity: 0,
          y: -70,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        🎂 Happy Birthday Malaika 🎂
      </motion.h1>

      <p className="wish">
        Make a wish and blow the candles. May your day be filled with happiness
        and beautiful memories.
      </p>

      <motion.div
        className="cake"
        initial={{
          scale: 0,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: 1,
        }}
      >
        <div className="cake-top"></div>

        <div className="cake-middle"></div>

        <div className="cake-bottom"></div>

        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className={`candle candle${item}`}>
            {!blown && <span className="flame"></span>}
          </div>
        ))}
      </motion.div>

      {!blown ? (
        <button onClick={blowCandles}>🕯 Blow The Candles</button>
      ) : (
        <>
          {showMessage && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.5,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1,
              }}
            >
              <h2>🎉 Happy Birthday To You ❤️</h2>

              <p className="celebrate-text">
                May your life always be filled with smiles, success, happiness
                and beautiful moments.
              </p>
            </motion.div>
          )}

          {showContinue && (
            <motion.button
              className="next-btn"
              initial={{
                opacity: 0,
                y: 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              onClick={onContinue}
            >
              Continue ❤️
            </motion.button>
          )}
        </>
      )}
    </div>
  );
}

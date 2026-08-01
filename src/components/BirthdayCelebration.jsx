import { useEffect, useState } from "react";
import "./BirthdayCelebration.css";
import Confetti from "react-confetti";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function BirthdayCelebration() {
  const [show, setShow] = useState(false);
  const navigate  = useNavigate()
  const onContinue = ()=>{
    navigate("/gift-box")
  }

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className="celebration">

      <Confetti recycle={false} numberOfPieces={350} />

      <div className="fireworks">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="balloons">
        {[1,2,3,4,5,6].map((item)=>(
          <div
            key={item}
            className={`balloon b${item}`}
          ></div>
        ))}
      </div>

      <div className="hearts">
        {[...Array(20)].map((_,i)=>(
          <span
            key={i}
            className="heart"
            style={{
              left:`${Math.random()*100}%`,
              animationDelay:`${Math.random()*6}s`
            }}
          >
            ❤
          </span>
        ))}
      </div>

      <motion.div
        className="message-card"
        initial={{scale:0,opacity:0}}
        animate={{scale:1,opacity:1}}
        transition={{duration:1}}
      >

        <h1>🎉 Happy Birthday Malaika 🎉</h1>

        <p>
          May today bring countless smiles,
          unforgettable memories,
          endless happiness,
          and beautiful surprises.
        </p>

        <p>
          Keep shining,
          keep smiling,
          and keep becoming
          the wonderful person you are.
        </p>

        <motion.h2
          animate={{
            scale:[1,1.08,1]
          }}
          transition={{
            repeat:Infinity,
            duration:1.5
          }}
        >
          🌸 Have an Amazing Birthday 🌸
        </motion.h2>

        <button onClick={onContinue}>
          Continue ❤️
        </button>

      </motion.div>

    </div>
  );
}
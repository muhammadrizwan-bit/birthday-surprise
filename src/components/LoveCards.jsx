import { useNavigate } from "react-router-dom";
import "../components/LoveCard.css";
import { motion } from "framer-motion";

export default function LoveCards() {
  const navigate = useNavigate()


  const continueFun = ()=>{



       navigate("/timeline")


  }
  return (
    <div className="love-page">
      <motion.div
        className="love-card"
        initial={{ opacity: 0, y: 80, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <span className="heart">❤</span>

        <h1>Happy Birthday, Malaika 🌸</h1>

        <p>
          Today isn't about grand promises or perfect words.
          It's simply a small reminder that you're appreciated
          and that your happiness genuinely matters.
        </p>

        <p>
          Life gives us beautiful days and difficult ones.
          Whatever has happened between us, I hope today brings
          you peace, countless smiles, and memories worth keeping.
        </p>

        <p>
          May this new year of your life be filled with success,
          good health, confidence, and people who always make
          you feel valued.
        </p>

        <p>
          If this little surprise made you smile even for a
          moment, then it has already achieved its purpose.
        </p>

        <div className="divider"></div>

        <h2>✨ Have the happiest birthday. ✨</h2>

        <p className="footer">
          Wishing you nothing but happiness today and always.
        </p>

        <button  onClick={continueFun}>
          Continue →
        </button>
      </motion.div>
    </div>
  );
}
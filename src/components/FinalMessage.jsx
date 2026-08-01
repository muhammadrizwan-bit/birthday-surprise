import { useEffect, useRef, useState } from "react";
import "./FinalMessage.css";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaHeart } from "react-icons/fa";

export default function FinalMessage() {
  const [scene, setScene] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("/audio/background.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.25;

    audioRef.current.play().catch(() => {});

    return () => {
      audioRef.current.pause();
    };
  }, []);

  return (
    <div className="final-page">
      <div className="hearts">
        {[...Array(25)].map((_, i) => (
          <FaHeart
            key={i}
            className="heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="glow glow1"></div>
      <div className="glow glow2"></div>

      <AnimatePresence mode="wait">
        {scene === 0 && (
          <motion.div
            key="intro"
            className="message-card"
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
            }}
            transition={{
              duration: 1,
            }}
          >
            <h1>❤️ A Small Story ❤️</h1>

            <TypeAnimation
              sequence={[
                `Every beautiful story has a beginning...

Some stories last forever...

Some become unforgettable memories...

And some quietly stay inside our hearts.

This is one of those stories...

Press the button below whenever you're ready...`,

                1000,
              ]}
              speed={70}
              wrapper="p"
              className="letter"
            />

            <button className="next-btn" onClick={() => setScene(1)}>
              Begin Story ❤️
            </button>
          </motion.div>
        )}

        {scene === 1 && (
          <motion.div
            key="scene1"
            className="message-card"
            initial={{
              opacity: 0,
              x: 120,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -120,
            }}
            transition={{
              duration: 0.9,
            }}
          >
            <h1>📅 09 August 2021</h1>

            <TypeAnimation
              sequence={[
                `I still remember that day very clearly.

A simple message appeared on my phone.

At that moment,
I never imagined that such a small notification would become the beginning of a beautiful chapter.

I smiled without even realizing it.

That first conversation felt ordinary...

But today, when I look back...

I realize it quietly changed many things.

Sometimes the smallest moments become the biggest memories...`,

                1000,
              ]}
              speed={75}
              wrapper="p"
              className="letter"
            />

            <button className="next-btn" onClick={() => setScene(2)}>
              Next Memory →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ================= SCENE 2 ================= */}

      {scene === 2 && (
        <motion.div
          key="scene2"
          className="message-card"
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -120 }}
          transition={{ duration: 0.8 }}
        >
          <h1>🌸 Beautiful Memories</h1>

          <TypeAnimation
            sequence={[
              `As time passed...

Our conversations slowly became part of everyday life.

There were simple moments,
shared smiles,
small jokes,
and memories that quietly became special.

Life is often made beautiful not by grand events,
but by the little moments we never expect to remember.

Those memories will always remain a valuable part of my journey.

No matter where life takes us,
I will always appreciate them.`,
              1000,
            ]}
            speed={75}
            wrapper="p"
            className="letter"
          />

          <button className="next-btn" onClick={() => setScene(3)}>
            Continue →
          </button>
        </motion.div>
      )}

      {/* ================= SCENE 3 ================= */}

      {scene === 3 && (
        <motion.div
          key="scene3"
          className="message-card"
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -120 }}
          transition={{ duration: 0.8 }}
        >
          <h1>🌙 Time Changed</h1>

          <TypeAnimation
            sequence={[
              `With time...

Life became different.

People grow,
situations change,
and sometimes silence replaces conversations.

Even though things changed,
I choose to remember the good moments
instead of focusing on the difficult ones.

Every chapter teaches us something,
and every memory helps us become better people.

For that,
I am grateful.`,
              1000,
            ]}
            speed={75}
            wrapper="p"
            className="letter"
          />

          <button className="next-btn" onClick={() => setScene(4)}>
            Continue →
          </button>
        </motion.div>
      )}

      {/* ================= SCENE 4 ================= */}

      {scene === 4 && (
        <motion.div
          key="scene4"
          className="message-card"
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -120 }}
          transition={{ duration: 0.8 }}
        >
          <h1>🙏 A Few Honest Words</h1>

          <TypeAnimation
            sequence={[
              `If I ever made mistakes...

or said something that caused pain...

I sincerely apologize.

No one is perfect,
and I have learned a lot through time.

This message is not about changing the past.

It is simply about expressing gratitude,
respect,
and wishing you nothing but happiness.

Thank you
for every lesson,
every memory,
and every moment that helped shape my journey.`,
              1000,
            ]}
            speed={75}
            wrapper="p"
            className="letter"
          />

          <button className="next-btn" onClick={() => setScene(5)}>
            Birthday Wishes 🎂
          </button>
        </motion.div>
      )}

      {/* ================= SCENE 5 ================= */}

      {scene === 5 && (
        <motion.div
          key="scene5"
          className="message-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>🎂 Happy Birthday</h1>

          <TypeAnimation
            sequence={[
              `On your special day...

I sincerely wish you a life filled with happiness,
good health,
peace,
success,
and countless beautiful memories.

May every new year of your life
bring more confidence,
more opportunities,
and many reasons to smile.

Thank you for taking the time
to read this little story.

I truly hope
today becomes one of your happiest birthdays.

Happy Birthday,
and take good care of yourself.`,
              1000,
            ]}
            speed={75}
            wrapper="p"
            className="letter"
          />

          <button className="next-btn" onClick={() => setScene(6)}>
            Read Final Words ❤️
          </button>
        </motion.div>
      )}

      {/* ================= SCENE 6 ================= */}

      {scene === 6 && (
        <motion.div
          key="scene6"
          className="message-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1>🌸 Final Words</h1>

          <p className="letter">
            Thank you for taking the time to visit this birthday surprise.
            <br />
            <br />
            Some memories stay with us not because we hold onto the past, but
            because they remind us of the kindness, growth, and moments that
            shaped our lives.
            <br />
            <br />
            I genuinely wish you a future filled with peace, happiness, success,
            and people who appreciate you.
            <br />
            still I want you ,I see your dreams,I am waiting for you I do not know why 
            I am in love with you... when I realize you will never come back in my life
            it hurts me a lot but this pain  has been given by myself after not treasuring
            you...but when I saw the world I realize you are perfect for me you are
            only that  special person I want in my life ....please come back ! 
            for now I promise you I will live like you want ...I will do whatever you will order me 


            <br />
            Happy Birthday once again.
            <br />
            <br />
            Take care of yourself.
          </p>

          <motion.button
            className="next-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert("Thank you for reading. 🌸")}
          >
            ❤️ Thank You For Reading
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}

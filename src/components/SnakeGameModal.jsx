import { useCallback, useEffect, useRef, useState } from "react";
import { playSfx } from "../utils/sfx";

const GRID = 16;
const INITIAL_SNAKE = [
  { x: 8, y: 8 },
  { x: 7, y: 8 },
  { x: 6, y: 8 },
];

export function SnakeGameModal({ isOpen, onClose }) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 12, y: 8 });
  const [dir, setDir] = useState({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const dirRef = useRef(dir);
  dirRef.current = dir;

  const spawnFood = useCallback((currentSnake) => {
    let next;
    do {
      next = {
        x: Math.floor(Math.random() * GRID),
        y: Math.floor(Math.random() * GRID),
      };
    } while (currentSnake.some((seg) => seg.x === next.x && seg.y === next.y));
    return next;
  }, []);

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setDir({ x: 1, y: 0 });
    dirRef.current = { x: 1, y: 0 };
    setFood({ x: 12, y: 8 });
    setScore(0);
    setGameOver(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    window.lenis?.stop();
    const onKey = (e) => {
      if (e.key === "Escape") {
        playSfx("key-press");
        onClose();
        return;
      }
      const d = dirRef.current;
      if (e.key === "ArrowUp" && d.y !== 1) setDir({ x: 0, y: -1 });
      if (e.key === "ArrowDown" && d.y !== -1) setDir({ x: 0, y: 1 });
      if (e.key === "ArrowLeft" && d.x !== 1) setDir({ x: -1, y: 0 });
      if (e.key === "ArrowRight" && d.x !== -1) setDir({ x: 1, y: 0 });
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || gameOver) return;
    const interval = setInterval(() => {
      setSnake((prev) => {
        const d = dirRef.current;
        const head = {
          x: (prev[0].x + d.x + GRID) % GRID,
          y: (prev[0].y + d.y + GRID) % GRID,
        };
        if (prev.some((seg) => seg.x === head.x && seg.y === head.y)) {
          setGameOver(true);
          return prev;
        }
        const nextSnake = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          playSfx("click");
          setScore((s) => s + 1);
          setFood(spawnFood(nextSnake));
        } else {
          nextSnake.pop();
        }
        return nextSnake;
      });
    }, 130);
    return () => clearInterval(interval);
  }, [isOpen, gameOver, food, spawnFood]);

  if (!isOpen) return null;

  return (
    <div className="modal show" role="dialog" aria-modal="true" aria-label="Snake Game">
      <div className="modal-bg" onClick={onClose} />
      <button type="button" className="modal-close" aria-label="Close snake game" onClick={onClose}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 5L19 19M19 5L5 19" stroke="var(--color-primary)" strokeWidth="2" />
        </svg>
      </button>
      <div className="modal-contain" style={{ maxWidth: 460, textAlign: "center" }}>
        <h2 className="h2-tag" style={{ marginBottom: "0.75rem" }}>( Snake Arcade )</h2>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", opacity: 0.7, marginBottom: "1rem" }}>
          SCORE: {score} · USE ARROW KEYS
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${GRID}, 1fr)`,
            width: "100%",
            aspectRatio: "1",
            border: "1px solid var(--color-border)",
            background: "var(--color-box)",
            marginInline: "auto",
          }}
        >
          {Array.from({ length: GRID * GRID }).map((_, idx) => {
            const x = idx % GRID;
            const y = Math.floor(idx / GRID);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;
            return (
              <div
                key={idx}
                style={{
                  border: "1px solid var(--color-border-light)",
                  backgroundColor: isHead
                    ? "var(--color-primary)"
                    : isBody
                    ? "rgba(3,3,3,0.65)"
                    : isFood
                    ? "#90211d"
                    : "transparent",
                }}
              />
            );
          })}
        </div>

        <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center", gap: "0.75rem" }}>
          <button type="button" className="topic-pill active" onClick={resetGame}>
            {gameOver ? "Play Again" : "Restart"}
          </button>
        </div>
      </div>
    </div>
  );
}

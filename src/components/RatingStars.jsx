import { useEffect, useState } from "react";

export default function RatingStars({ rating }) {
    const [filled, setFilled] = useState(0);
    const stars = Math.round(rating / 2);

    useEffect(() => {
        setFilled(0);

        const interval = setInterval(() => {
            setFilled((prev) => {
                if (prev < stars) return prev + 1;
                clearInterval(interval);
                return prev;
            });
        }, 120);

        return () => clearInterval(interval);
    }, [stars]);

    return (
        <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
                <span
                    key={i}
                    className={`star ${i < filled ? "filled" : ""}`}
                >
          ★
        </span>
            ))}
        </div>
    );
}

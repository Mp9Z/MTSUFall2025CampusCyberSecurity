// components/RightAnimation.jsx
import "./right-animation.css";

export default function RightAnimation({ rings = 21 }) {
  return (
    <div className="right-animation">
      {/* render 0..rings-1 */}
      {Array.from({ length: rings }).map((_, i) => (
        <div key={i} className="circle" style={{ ["--i"]: i }} />
      ))}
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "./front.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  // slideshow images
  const images = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511735643442-503bb3bd348a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvcHxlbnwwfHwwfHx8MA%3D%3D",
    "https://media.istockphoto.com/id/506164764/photo/tractor-spraying-soybean-field.jpg?s=612x612&w=0&k=20&c=h27yHr07QNSghYS20iwYBCGjZIa2HlXqrZDkM0ZsYEw=",
    "https://media.istockphoto.com/id/108313157/photo/india-farming.jpg?s=612x612&w=0&k=20&c=eIh5qLq3fmUIKfVVzg1GO-aU2cTXCH_6yjf16zMPEK8=",
    "https://media.istockphoto.com/id/1203647013/photo/sapling-mung-bean-in-agriculture-garden.jpg?s=612x612&w=0&k=20&c=BI9ivcU_bnBpQqwC-1ElhDjdrMVpvgDf0ty6i2hDmlE="
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setMessage("⚠️ Please fill in all fields.");
      setColor("red");
      return;
    }

    if (email === "test@example.com" && password === "12345") {
      setMessage("✅ Login successful!");
      setColor("green");
    } else {
      setMessage("❌ Invalid email or password!");
      setColor("red");
    }
  };

  return (
    <div>
      <h1 className="one">Public Hub</h1>

      <div className="main-box">
        {/* Left side - login */}
        <div className="login-box">
          <h2 className="highlight-text">Let's go 🚀</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
            <p id="message" style={{ color }}>{message}</p>
          </form>
        </div>

        {/* Right side - slideshow */}
        <div className="image-box">
          <img src={images[currentImage]} alt="slideshow" />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

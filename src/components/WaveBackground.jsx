import React, { useEffect, useRef } from 'react';

const WaveBackground = ({ children }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let waves = [];
    const waveCount = 3;
    const waveHeight = 100;
    const waveSpeed = 0.02;
    const waveColor = '#01a7c2';

    for (let i = 0; i < waveCount; i++) {
      waves.push({
        y: canvas.height / waveCount * i,
        amplitude: waveHeight * (1 - i / waveCount),
        frequency: 0.02 + i * 0.01,
        phase: i * Math.PI / 2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.y);
        for (let x = 0; x < canvas.width; x++) {
          const y = wave.y + Math.sin(x * wave.frequency + wave.phase) * wave.amplitude;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        ctx.fillStyle = waveColor;
        ctx.fill();
        wave.phase += waveSpeed;
      });
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <canvas
        ref={canvasRef}
        className="canvas"
        style={{ position: 'absolute', top: 0, left: 0, zIndex: -20 }}
      />
      {children}
    </div>
  );
};

export default WaveBackground;
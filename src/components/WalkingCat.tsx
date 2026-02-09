import { useEffect, useRef } from "react";

const WalkingCat = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>();
  const catRef = useRef({
    x: -80,
    y: 0,
    direction: 1,
    frame: 0,
    speed: 1.2,
    tailAngle: 0,
    legPhase: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      catRef.current.y = canvas.height - 60;
    };
    resize();
    window.addEventListener("resize", resize);

    const drawCat = (ctx: CanvasRenderingContext2D) => {
      const cat = catRef.current;
      const x = cat.x;
      const y = cat.y;
      const dir = cat.direction;
      const legSwing = Math.sin(cat.legPhase) * 12;
      const tailSwing = Math.sin(cat.legPhase * 0.6) * 25;

      ctx.save();
      ctx.translate(x, y);
      if (dir < 0) {
        ctx.scale(-1, 1);
      }

      // Body
      ctx.fillStyle = "hsl(142 71% 45% / 0.15)";
      ctx.strokeStyle = "hsl(142 71% 45% / 0.5)";
      ctx.lineWidth = 1.5;
      
      // Body shape
      ctx.beginPath();
      ctx.ellipse(0, -15, 22, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Head
      ctx.beginPath();
      ctx.ellipse(24, -22, 10, 9, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Ears
      ctx.beginPath();
      ctx.moveTo(20, -30);
      ctx.lineTo(18, -40);
      ctx.lineTo(25, -32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(28, -29);
      ctx.lineTo(29, -39);
      ctx.lineTo(34, -30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Eyes
      ctx.fillStyle = "hsl(142 71% 45% / 0.8)";
      ctx.beginPath();
      ctx.ellipse(22, -24, 2, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(29, -23, 2, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pupils
      ctx.fillStyle = "hsl(222 47% 11%)";
      ctx.beginPath();
      ctx.ellipse(22.5, -23.5, 1, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(29.5, -22.5, 1, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.fillStyle = "hsl(0 60% 60% / 0.5)";
      ctx.beginPath();
      ctx.ellipse(33, -20, 1.5, 1, 0, 0, Math.PI * 2);
      ctx.fill();

      // Whiskers
      ctx.strokeStyle = "hsl(142 71% 45% / 0.3)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(33, -19); ctx.lineTo(45, -22);
      ctx.moveTo(33, -18); ctx.lineTo(44, -16);
      ctx.moveTo(33, -21); ctx.lineTo(44, -25);
      ctx.stroke();

      // Legs with walking animation
      ctx.strokeStyle = "hsl(142 71% 45% / 0.5)";
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      
      // Front legs
      ctx.beginPath();
      ctx.moveTo(14, -6);
      ctx.lineTo(14 + legSwing * 0.5, 2);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(8, -5);
      ctx.lineTo(8 - legSwing * 0.5, 2);
      ctx.stroke();

      // Back legs
      ctx.beginPath();
      ctx.moveTo(-14, -6);
      ctx.lineTo(-14 - legSwing * 0.5, 2);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(-8, -5);
      ctx.lineTo(-8 + legSwing * 0.5, 2);
      ctx.stroke();

      // Tail
      ctx.strokeStyle = "hsl(142 71% 45% / 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-22, -15);
      const tailEndX = -38 + Math.sin(tailSwing * 0.02) * 5;
      const tailEndY = -30 + Math.cos(tailSwing * 0.02) * 5;
      ctx.quadraticCurveTo(-30, -25 + tailSwing * 0.1, tailEndX, tailEndY);
      ctx.stroke();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const cat = catRef.current;
      cat.legPhase += 0.15;
      cat.x += cat.speed * cat.direction;

      // Reverse direction at edges
      if (cat.x > canvas.width + 80) {
        cat.direction = -1;
      } else if (cat.x < -80) {
        cat.direction = 1;
      }

      drawCat(ctx);
      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ background: "transparent" }}
    />
  );
};

export default WalkingCat;

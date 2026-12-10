import React, { useEffect, useRef } from 'react';

interface GenerativeCanvasVideoProps {
  imageUrl: string;
  motionStyle: string;
  isPlaying: boolean;
  className?: string;
}

export const GenerativeCanvasVideo: React.FC<GenerativeCanvasVideoProps> = ({
  imageUrl,
  motionStyle,
  isPlaying,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let step = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    const render = () => {
      canvas.width = canvas.parentElement?.clientWidth || 360;
      canvas.height = canvas.parentElement?.clientHeight || 640;

      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      if (img.complete && img.naturalWidth > 0) {
        ctx.save();

        if (isPlaying) {
          step += 0.02;
        }

        // Calculate motion based on style
        let scale = 1.0;
        let dx = 0;
        let dy = 0;
        let rotation = 0;

        switch (motionStyle) {
          case 'cyber_pulse':
            scale = 1.0 + Math.sin(step * 2) * 0.08;
            break;
          case 'neon_drift':
            dx = Math.sin(step) * 20;
            dy = Math.cos(step) * 15;
            scale = 1.1;
            break;
          case 'glitch_wave':
            dx = (Math.random() - 0.5) * (isPlaying ? 6 : 0);
            scale = 1.05;
            break;
          case 'slow_pan':
            dx = Math.sin(step * 0.5) * 40;
            scale = 1.15;
            break;
          case 'cinematic_zoom':
          default:
            scale = 1.0 + (Math.sin(step * 0.8) + 1) * 0.06;
            break;
        }

        ctx.translate(w / 2 + dx, h / 2 + dy);
        ctx.rotate(rotation);
        ctx.scale(scale, scale);

        // Aspect cover scaling
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = w / h;
        let drawW = w;
        let drawH = h;

        if (imgRatio > canvasRatio) {
          drawH = h;
          drawW = h * imgRatio;
        } else {
          drawW = w;
          drawH = w / imgRatio;
        }

        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();

        // Neon Glow & Particle Overlays for AI look
        if (isPlaying) {
          ctx.save();
          // Subtle Cyberpunk/Neon vignette
          const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.8);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, 'rgba(15, 23, 42, 0.7)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Particles
          ctx.fillStyle = '#f43f5e';
          for (let i = 0; i < 15; i++) {
            const px = (Math.sin(step + i) * 0.5 + 0.5) * w;
            const py = ((step * 50 + i * 40) % h);
            ctx.beginPath();
            ctx.arc(px, py, (i % 3) + 1, 0, Math.PI * 2);
            ctx.fillStyle = i % 2 === 0 ? 'rgba(251, 191, 36, 0.6)' : 'rgba(244, 63, 94, 0.6)';
            ctx.fill();
          }
          ctx.restore();
        }
      } else {
        // Fallback loading placeholder canvas
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Loading AI Video Canvas...', w / 2, h / 2);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [imageUrl, motionStyle, isPlaying]);

  return <canvas ref={canvasRef} className={`w-full h-full object-cover ${className}`} />;
};

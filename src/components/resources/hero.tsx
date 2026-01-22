'use client';
import { use, useEffect, useRef, useState } from 'react';
import './hero.css'

type ActionsTypes = 'idle/' | 'run/' | 'jump/' | 'hurt/';

const Hero = ({ atlas, imageSrc }: { atlas: any, imageSrc: string }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [action, setAction] = useState<ActionsTypes>('idle/');
  const actionRef = useRef<ActionsTypes>(action);
  const [frameIndex, setFrameIndex] = useState<number>(0);

  const positionRef = useRef({ x: 0, y: 0 });
  const directionRef = useRef(1);
  const keysPressed = useRef<Set<string>>(new Set());
  const speed = 5;
  // ------------------------------------

  const fps = 30;

  useEffect(() => {
    actionRef.current = action;
  }, [action]);

  const drawFrame = (frameKey: string) => {
    if (heroRef.current && atlas.frames[frameKey]) {
      const frameData = atlas.frames[frameKey].frame;
      heroRef.current.style.backgroundImage = `url(${imageSrc})`;
      heroRef.current.style.width = `${frameData.w}px`;
      heroRef.current.style.height = `${frameData.h}px`;
      heroRef.current.style.backgroundPosition = `-${frameData.x}px -${frameData.y}px`;
    }
  }

  useEffect(() => {
    const currentFrames = Object.keys(atlas.frames)
      .filter(key => key.includes(action))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (currentFrames.length === 0) return;

    let frameIndex = 0;
    let intervalId: NodeJS.Timeout;
    let timeoutId: NodeJS.Timeout;

    if (action === 'jump/') {
         const midFrameIndex = Math.floor(currentFrames.length / 2);
         const playSecondHalf = () => {
            intervalId = setInterval(() => {
                frameIndex++;
                if (frameIndex < currentFrames.length) drawFrame(currentFrames[frameIndex]);
                else { clearInterval(intervalId); setAction('idle/'); }
            }, 1000/fps);
         };
         intervalId = setInterval(() => {
            drawFrame(currentFrames[frameIndex]);
            if (frameIndex < midFrameIndex) frameIndex++;
            else { clearInterval(intervalId); timeoutId = setTimeout(playSecondHalf, 100); }
         }, 1000/fps);

    } else {
        intervalId = setInterval(() => {
            drawFrame(currentFrames[frameIndex]);
            frameIndex = (frameIndex + 1) % currentFrames.length;
        }, 1000 / fps);
    }

    return () => { clearInterval(intervalId); clearTimeout(timeoutId); };
  }, [action, atlas, fps, imageSrc]);

  useEffect(() => {
    const moveInterval = setInterval(() => {
      if (!heroRef.current) return;
      let moved = false;

      if (keysPressed.current.has('ArrowRight')) {
        positionRef.current.x += speed;
        directionRef.current = 1;
        moved = true;
      }
      if (keysPressed.current.has('ArrowLeft')) {
        positionRef.current.x -= speed;
        directionRef.current = -1;
        moved = true;
      }

      if (keysPressed.current.has('ArrowUp')) {
        positionRef.current.y -= speed;
        moved = true;
      }

      if (keysPressed.current.has('ArrowDown')) {
        positionRef.current.y += speed
        moved = true;
      }

      heroRef.current.style.transform = `translateX(${positionRef.current.x}px) translateY(${positionRef.current.y}px) scaleX(${directionRef.current})`;
      setFrameIndex(positionRef.current.x);

      const percent = (positionRef.current.x / window.innerWidth) * 100;
      console.log('Position percent across screen:', percent.toFixed(2));

    }, 1000 / 60);

    return () => clearInterval(moveInterval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;

      if (event.code === 'ArrowRight' || event.code === 'ArrowLeft' || event.code === 'ArrowUp' || event.code === 'ArrowDown') {
        keysPressed.current.add(event.code); // <--- จำว่ากด

        if (actionRef.current !== 'jump/') {
          setAction('run/');
        }
      }

      if (event.code === 'Space') {
        if (actionRef.current !== 'jump/') {
          setAction('jump/');
        }
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === 'ArrowRight' || event.code === 'ArrowLeft' || event.code === 'ArrowUp' || event.code === 'ArrowDown') {
        keysPressed.current.delete(event.code); // <--- จำว่าปล่อยแล้ว
        if (keysPressed.current.size === 0 && actionRef.current !== 'jump/') {
            setAction('idle/');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return (
    <>
    <div className="bg-image" style={{
        position: 'absolute',
        top: '344px',
        width: '100%',
        height: '262px',
        backgroundPosition: '0px 618px',
        backgroundImage: `url(/resources/indestructo-iphone-highway2.jpg)`,
        filter: 'grayscale(1) blur(3px)',
        zIndex: 9999999,
        maskImage: `radial-gradient(circle at ${positionRef.current.x + 1100}px 50%,rgba(63, 94, 251, 0) 0%, rgba(252, 70, 107, 1) 30%)`,
       }} />
    <div ref={heroRef} className='hero-container'>
        {/* ต้องตั้ง position: absolute หรือ relative ให้ hero ด้วยถ้าจะใช้ left/top แต่วิธีนี้เราใช้ transform ไม่ต้องห่วง */}
      <div id="hero" />
    </div>
    </>
  );
}

export default Hero;

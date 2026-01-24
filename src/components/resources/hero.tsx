'use client';
import { useEffect, useRef, useState } from 'react';
import './hero.css'

type ActionsTypes = 'idle/' | 'run/' | 'jump/' | 'hurt/';

interface AtlasFrame {
  frame: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
}

interface Atlas {
  frames: Record<string, AtlasFrame>;
}

const Hero = ({ atlas, imageSrc }: { atlas: Atlas, imageSrc: string }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const blockLHeroRef = useRef<HTMLDivElement>(null);
  const blockRHeroRef = useRef<HTMLDivElement>(null);
  const blockTHeroRef = useRef<HTMLDivElement>(null);
  const blockBHeroRef = useRef<HTMLDivElement>(null);
  const [action, setAction] = useState<ActionsTypes>('idle/');
  const actionRef = useRef<ActionsTypes>(action);

  const positionRef = useRef({ x: 0, y: 375 });
  const directionRef = useRef(1);
  const keysPressed = useRef<Set<string>>(new Set());
  const speed = 5;
  // ------------------------------------

  const fps = 30;

  useEffect(() => {
    actionRef.current = action;
  }, [action]);

  useEffect(() => {
    const drawFrame = (frameKey: string) => {
      if (heroRef.current && atlas.frames[frameKey]) {
        const frameData = atlas.frames[frameKey].frame;
        heroRef.current.style.backgroundImage = `url(${imageSrc})`;
        heroRef.current.style.width = `${frameData.w}px`;
        heroRef.current.style.height = `${frameData.h}px`;
        heroRef.current.style.backgroundPosition = `-${frameData.x}px -${frameData.y}px`;
      }
    }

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
      if (!heroRef.current && !blockRHeroRef.current) return;
      if (heroRef.current && blockRHeroRef.current) {
        const heroRect = heroRef.current.getBoundingClientRect();
        const blockRRect = blockRHeroRef.current.getBoundingClientRect();
        const blockLRect = blockLHeroRef.current!.getBoundingClientRect();
        const blockTRect = blockTHeroRef.current!.getBoundingClientRect();
        const blockBRect = blockBHeroRef.current!.getBoundingClientRect();

        // ตรวจสอบการชนกันทางซ้าย
        if (heroRect.left <= blockLRect.right &&
            heroRect.right > blockLRect.right &&
            heroRect.bottom > blockLRect.top &&
            heroRect.top < blockLRect.bottom) {
          positionRef.current.x = blockLRect.right + (positionRef.current.x - heroRect.left);
        }

        if (heroRect.top <= blockTRect.bottom &&
            heroRect.bottom > blockTRect.bottom &&
            heroRect.right > blockTRect.left &&
            heroRect.left < blockTRect.right) {
          positionRef.current.y = blockTRect.bottom + (positionRef.current.y - heroRect.top);
        }

        // ตรวจสอบการชนกันทางล่าง
        if (heroRect.bottom >= blockBRect.top &&
            heroRect.top < blockBRect.top &&
            heroRect.right > blockBRect.left &&
            heroRect.left < blockBRect.right) {
          positionRef.current.y = blockBRect.top - heroRect.height - (heroRect.top - positionRef.current.y);
        }

        // ตรวจสอบการชนกันทางขวา
        if (heroRect.right >= blockRRect.left &&
            heroRect.left < blockRRect.left &&
            heroRect.bottom > blockRRect.top &&
            heroRect.top < blockRRect.bottom) {
          positionRef.current.x = blockRRect.left - heroRect.width - (heroRect.left - positionRef.current.x);
        }
      }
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
        positionRef.current.y += speed;
        moved = true;
      }

      if (heroRef.current) {
        heroRef.current.style.transform = `translateX(${positionRef.current.x}px) translateY(${positionRef.current.y}px) scaleX(${directionRef.current})`;
      }


      if (!moved && actionRef.current !== 'jump/') {
        setAction('idle/');
      }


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
    <div>
      <div ref={blockRHeroRef} className='blocked-area right' />
      <div ref={blockTHeroRef} className='blocked-area top' />
      <div ref={heroRef} className='hero-container' />
      <div ref={blockLHeroRef} className='blocked-area left' />
      <div ref={blockBHeroRef} className='blocked-area bottom' />
    </div>
  );
}

export default Hero;

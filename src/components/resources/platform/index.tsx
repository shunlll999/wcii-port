'use client';
import React, { useMemo } from 'react';
import './platform.css'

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

const Platform =  ({ atlas, imageSrc }: { atlas: Atlas, imageSrc: string }) => {
  const frameData = useMemo(() => {
    const platformFrameKey = Object.keys(atlas.frames).find(key => key.includes('coconuttree'));
    return platformFrameKey ? atlas.frames[platformFrameKey] : null;
  }, [atlas]);

  return <div className="platform-container">
    {frameData && (
      <div>
      <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
            left: '330px',
            transform: 'scale(0.7) scaleX(-1) translateY(-20px)',
            filter: 'blur(5px)'
          }}
        />
        <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
             transform: 'scale(1.2)',
          }}
        />
        <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
            left: '830px',
            transform: 'scale(0.7) scaleX(-1) translateY(-20px)',
            filter: 'blur(5px)'
          }}
        />
        <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
            left: '700px',
            bottom: '150px',
            transform: 'scale(0.9)',
            filter: 'blur(3px)'
          }}
        />

         <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
            left: '100px',
            transform: 'scale(0.8)',
            bottom: '150px',
            filter: 'blur(3px)'
          }}
        />
        <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
            left: '950px',
            transform: 'scale(0.8) ',
            bottom: '150px',
            filter: 'blur(3px)'
          }}
        />
        <div
          className="platform"
          style={{
            width: `${frameData.frame.w}px`,
            height: `${frameData.frame.h}px`,
            backgroundImage: `url(${imageSrc})`,
            backgroundPosition: `-${frameData.frame.x}px -${frameData.frame.y}px`,
             transform: 'scale(1.6) translateY(40px) scaleX(-1)',
             filter: 'blur(0) drop-shadow(0 -16px 20px rgba(0, 0, 0, 0.82))',
             left: '660px',
             zIndex:99999999,
          }}
        />
      </div>
    )}
  </div>;
};

export default Platform;

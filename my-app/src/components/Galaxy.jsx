import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const Galaxy = ({ className }) => {
  const containerRef = useRef(null);
  const [effect, setEffect] = useState(null);

  useEffect(() => {
    if (!effect && window.VANTA && window.VANTA.GLOBE && containerRef.current) {
      const vanta = window.VANTA.GLOBE({
        el: containerRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x7c4dff,
        backgroundColor: 0x0b1020,
      });
      setEffect(vanta);
    }

    return () => {
      if (effect && effect.destroy) effect.destroy();
    };
  }, [effect]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '380px', borderRadius: '6px', overflow: 'hidden' }}
    />
  );
};

export default Galaxy;




import React, { useRef, useEffect, useState } from 'react';
import './MotorShowcase.css';

const MotorShowcase = () => {
    const canvasRef = useRef(null);
    const [images] = useState([]);
    const frameCount = 192;
    const [loaded, setLoaded] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);

    const currentFrame = (index) => (
        `/frames/ezgif-frame-${String(index).padStart(3, '0')}.png`
    );

    useEffect(() => {
        let imagesLoaded = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                imagesLoaded++;
                setLoadingProgress(Math.floor((imagesLoaded / frameCount) * 100));
                if (imagesLoaded === frameCount) {
                    setLoaded(true);
                }
            };
            images.push(img);
        }
    }, [images]);

    useEffect(() => {
        if (!loaded) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const drawImageScaled = (img, ctx) => {
            const canvas = ctx.canvas;
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);
            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
        };

        drawImageScaled(images[0], context);

        const handleScroll = () => {
            const html = document.documentElement;
            const scrollTop = html.scrollTop || document.body.scrollTop;
            const maxScrollTop = html.scrollHeight - window.innerHeight;

            const scrollFraction = scrollTop / maxScrollTop;
            const frameIndex = Math.max(0, Math.min(
                frameCount - 1,
                Math.round(scrollFraction * (frameCount - 1))
            ));

            requestAnimationFrame(() => drawImageScaled(images[frameIndex], context));
        };

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            handleScroll(); // Redraw on resize
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, [loaded, images]);

    return (
        <div className="fixed-background">
            {!loaded && (
                <div className="loading-container">
                    <div className="loading-text">LOADING <span className="accent">{loadingProgress}%</span></div>
                    <div className="loading-bar">
                        <div className="loading-fill" style={{ width: `${loadingProgress}%` }}></div>
                    </div>
                </div>
            )}
            <canvas ref={canvasRef} className="motor-canvas"></canvas>
            <div className="background-overlay"></div>
        </div>
    );
};

export default MotorShowcase;

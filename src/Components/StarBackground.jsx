import React, { useEffect, useState } from "react";


// id,size, x, y, opacity, animationDuration
// id,size, x, y, Delay, animationDuration

const StarBackground = () => {
    const [stars, setStars] = useState([]);
    const [Meteor, setMeteor] = useState([]);

    const generateStars = () => {
        const numberofStars = Math.floor((window.innerWidth * window.innerHeight) / 10000);
        const newStars = []
        for (let i = 0; i < numberofStars; i++) {
            newStars.push({
                id: i,
                size: Math.random() * 3 + 1,
                x: Math.random() * 100,
                y: Math.random() * 100,
                opacity: Math.random() * 0.5 + 0.5,
                animationDuration: Math.random() * 4 + 2,
            })

        }
        setStars(newStars);
    };

    const generateMeteor = () => {
        const numberofMeteors = 6;
        const newMeteors = []
        for (let i = 0; i < numberofMeteors; i++) {
            newMeteors.push({
                id: i,
                size: Math.random() * 2 + 1,
                x: Math.random() * 100,
                y: Math.random() * 80,
                Delay: Math.random() * 15,
                animationDuration: Math.random() * 3 + 3,
            })

        }
        setMeteor(newMeteors);
    };

    useEffect(() => {
        generateMeteor();
        generateStars();

        const handleResize = () => {
            generateStars();
        }

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="star animate-pulse-subtle absolute rounded-full bg-white"
                    style={{
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        opacity: star.opacity,
                        animationDuration: `${star.animationDuration}s`,
                    }}
                />
            ))}
            {Meteor.map((meteor) => (
                <div
                    key={meteor.id}
                    className="meteor animate-meteor"
                    style={{
                        width: `${meteor.size * 40}px`,
                        height: `${meteor.size}px`,
                        left: `${meteor.x}%`,
                        top: `${meteor.y}%`,
                        AnimationDelay: meteor.Delay,
                        animationDuration: `${meteor.animationDuration}s`,
                    }}
                />
            ))}
        </div>
    );
};

export default StarBackground;

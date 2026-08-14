import  { useState, useEffect } from 'react';

function DigitalClock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timerID = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(timerID);
    }, []);

    return (
        <div>
            <h1>เวลาปัจจุบัน: {time}</h1>
        </div>
    );
}

export default DigitalClock;

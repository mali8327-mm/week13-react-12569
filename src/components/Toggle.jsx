import  { useState } from 'react';

function Toggle() {
    //Array Destructuring ([count, setCount])
    const [isVisible, setIsVisible] = useState(false);
    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'ซ่อนเนื้อหา' : 'เเสดงเนื้อหา'}
            </button>
            {isVisible && <p>ยินดีต้อนรับสู่บทเรียน React!</p>}
        </div>
    );
}

export default Toggle;
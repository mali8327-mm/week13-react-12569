import { useState } from 'react';

function ColorPicker() {
    const [bgColors, setBgColors] = useState('#ffffff')
    return (
        <div style={{ backgroundColor: bgColors}}>
            <h3>เลือกสีพื้นหลังที่ชอบ</h3>
            <button onClick={() => setBgColors(['#fee2e2'])}>สีเเดงอ่อน</button>
            <button onClick={() => setBgColors(['#dcfce7'])} style={{ margin: '0 10px' }}>สีเขียวอ่อน</button>
            <button onClick={() => setBgColors(['#e0f2fe'])}>สีฟ้าอ่อน</button>
        </div>
    );
}

export default ColorPicker;
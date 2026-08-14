import  { useState } from 'react';

function RegisterForm() {
    const [email, setEmail] = useState("");
    const handleRegister = (e) => { 
        e.preventDefault();
        alert(`ลงทะเบียนสำเร็จด้วนอีเมลล์: ${email}`)
    };
    return (
        <div>
            <form onSubmit={handleRegister}>
                <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">บันทึกการลงทะเบียน</button>
            </form>
        </div>
    );
}

export default RegisterForm;
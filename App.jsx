import React, { useState } from 'react';

export default function App() {
    const [activeColor, setActiveColor] = useState('black');
    const colors = ['red', 'blue', 'green', 'black'];
    return (
        <div>
            <h1>Pixel Art Canvas</h1>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', margin: '20px 0' }}>
                {colors.map((color) => (
                    <button
                        key={color}
                        onClick={() => setActiveColor(color)}
                        style={{
                            backgroundColor: color,
                            borderRadius: '50%',
                            border: activeColor === color ? '3px solid gold' : '1px solid #ccc',
                            width: '50px',
                            height: '50px',
                            cursor: 'pointer',
                        }}
                    />
                ))}
            </div>
            <p>Current Brush: <strong style={{ color: activeColor }}>{activeColor}</strong></p>
        </div>
    );
}
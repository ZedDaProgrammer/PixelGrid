import React, { useState } from 'react';

export default function App() {
    const [activeColor, setActiveColor] = useState('red');
    const [pixels, setPixels] = useState(Array(256).fill('white'));
    const colors = ['red', 'blue', 'green', 'black'];
    const updatePixelColor = (index) => {
        const updatePixels = [...pixels];
        updatePixels[index] = activeColor;
        setPixels(updatePixels)
    }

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

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(16, 20px)',
                gridTemplateRows: 'repeat(16, 20px)',
                gap: '1px',
                width: 'fit-content',
                backgroundColor: ' #ccc',
                margin: '20px auto',
                border: '2px solid #333',
            }}>
                {pixels.map((pixelColor, index) => (
                    <div key={index}
                        onClick={() => updatePixelColor(index)}
                        style={{
                            width: '20px',
                            height: '20px',
                            backgroundColor: pixelColor,
                            cursor: 'pointer',
                        }} />
                ))}

            </div>

        </div>


    );
}
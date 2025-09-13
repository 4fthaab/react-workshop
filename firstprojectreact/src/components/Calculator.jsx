import React from 'react'
import { useState } from 'react';
import './Calculator.css'

const Calculator = () => {
    const [firstNumber, setFirstNumber] = useState(0);
    const [secondNumber, setSecondNumber] = useState(0);
    const [result, setResult] = useState(0);
  return (
    <div>
        <div>
            <input type="number" placeholder='First Number' onChange={e => setFirstNumber(Number(e.target.value))}/>
            <input type="number" placeholder='Second Number'onChange={e => setSecondNumber(Number(e.target.value))}/>
        </div>
        <button onClick={() => setResult((firstNumber)+(secondNumber))}>Calculate</button>
        <br></br>
        <input type="number" placeholder='Result' value={result} disabled/>
    </div>
  )
}

export default Calculator
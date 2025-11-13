import { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const formatDisplay = (value) => {
    if (value.length > 12) {
      const num = parseFloat(value);
      if (num > 999999999999 || num < -999999999999) {
        return num.toExponential(6);
      }
    }
    return value;
  };

  const Button = ({ onClick, className = '', children, ...props }) => (
    <button
      onClick={onClick}
      className={`
        text-2xl sm:text-3xl font-semibold
        rounded-xl transition-all duration-150
        active:scale-95 hover:opacity-90
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Display */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-4 shadow-2xl">
          <div className="bg-gray-900 rounded-xl p-6 min-h-[120px] flex items-center justify-end">
            <div className="text-right w-full">
              <div className="text-gray-400 text-sm sm:text-base mb-1 min-h-[20px]">
                {previousValue !== null && operation ? `${previousValue} ${operation}` : ''}
              </div>
              <div className="text-white text-3xl sm:text-4xl md:text-5xl font-mono font-bold break-all">
                {formatDisplay(display)}
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-2xl">
          <div className="grid grid-cols-4 gap-3 sm:gap-4 grid-rows-[repeat(5,minmax(0,1fr))]">
            {/* Row 1 */}
            <Button
              onClick={clear}
              className="col-span-2 bg-red-500 hover:bg-red-600 text-white h-14 sm:h-16"
            >
              Clear
            </Button>
            <Button
              onClick={() => performOperation('/')}
              className="bg-orange-500 hover:bg-orange-600 text-white h-14 sm:h-16"
            >
              ÷
            </Button>
            <Button
              onClick={() => performOperation('*')}
              className="bg-orange-500 hover:bg-orange-600 text-white h-14 sm:h-16"
            >
              ×
            </Button>

            {/* Row 2 */}
            <Button
              onClick={() => inputNumber(7)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              7
            </Button>
            <Button
              onClick={() => inputNumber(8)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              8
            </Button>
            <Button
              onClick={() => inputNumber(9)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              9
            </Button>
            <Button
              onClick={() => performOperation('-')}
              className="bg-orange-500 hover:bg-orange-600 text-white h-14 sm:h-16"
            >
              −
            </Button>

            {/* Row 3 */}
            <Button
              onClick={() => inputNumber(4)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              4
            </Button>
            <Button
              onClick={() => inputNumber(5)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              5
            </Button>
            <Button
              onClick={() => inputNumber(6)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              6
            </Button>
            <Button
              onClick={() => performOperation('+')}
              className="bg-orange-500 hover:bg-orange-600 text-white h-14 sm:h-16"
            >
              +
            </Button>

            {/* Row 4 */}
            <Button
              onClick={() => inputNumber(1)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              1
            </Button>
            <Button
              onClick={() => inputNumber(2)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              2
            </Button>
            <Button
              onClick={() => inputNumber(3)}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              3
            </Button>
            <div className="row-span-2">
              <Button
                onClick={handleEquals}
                className="bg-green-500 hover:bg-green-600 text-white h-full sm:h-full w-full flex items-center justify-center"
              >
                =
              </Button>
            </div>

            {/* Row 5 */}
            <Button
              onClick={() => inputNumber(0)}
              className="col-span-2 bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              0
            </Button>
            <Button
              onClick={inputDecimal}
              className="bg-gray-700 hover:bg-gray-600 text-white h-14 sm:h-16"
            >
              .
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;



"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Eraser } from "lucide-react";

const Calculator = () => {
  const [displayValue, setDisplayValue] = useState("0");
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (displayValue.length >= 15) return; // Limit display length
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === "0" ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue("0.");
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes(".")) {
      setDisplayValue(displayValue + ".");
    }
  };

  const clearDisplay = () => {
    setDisplayValue("0");
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };
  
  const backspace = () => {
    if (waitingForSecondOperand) return;
    setDisplayValue(displayValue.slice(0, -1) || "0");
  }

  const handleOperator = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
      setOperator(nextOperator);
      return;
    }

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = performCalculation();
      if (result === null) return;
      const resultString = String(result);
      setDisplayValue(resultString);
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const performCalculation = (): number | null => {
    if (firstOperand === null || operator === null) return null;
    
    const secondOperand = parseFloat(displayValue);
    let result = 0;

    switch (operator) {
      case "+":
        result = firstOperand + secondOperand;
        break;
      case "-":
        result = firstOperand - secondOperand;
        break;
      case "*":
        result = firstOperand * secondOperand;
        break;
      case "/":
        if (secondOperand === 0) {
            setDisplayValue("Error");
            setFirstOperand(null);
            setOperator(null);
            setWaitingForSecondOperand(true);
            return null;
        }
        result = firstOperand / secondOperand;
        break;
      default:
        return secondOperand;
    }
    // Format to a reasonable precision
    return parseFloat(result.toPrecision(15));
  };
  
  const handleEquals = () => {
      if (operator === null || firstOperand === null) return;
      const result = performCalculation();
      if (result === null) return;
      
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(true);
  }

  const CalculatorButton = ({
    onClick,
    children,
    className,
    variant = "secondary",
  }: {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "secondary" | "special";
  }) => {
    const baseClasses = "text-3xl h-20 w-full rounded-2xl shadow-md transition-transform transform active:scale-95";
    const variantClasses = {
      default: "bg-orange-500 hover:bg-orange-600 text-white",
      secondary: "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-black dark:text-white",
      special: "bg-gray-400 dark:bg-gray-500 hover:bg-gray-500 dark:hover:bg-gray-400 text-black dark:text-white"
    };
    return (
      <Button
        onClick={onClick}
        className={cn(baseClasses, variantClasses[variant], className)}
        size="lg"
      >
        {children}
      </Button>
    );
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-sm shadow-2xl bg-white dark:bg-black rounded-3xl overflow-hidden border-4 border-gray-200 dark:border-gray-800">
        <CardContent className="p-6">
          <div className="bg-transparent text-right p-4 rounded-lg mb-6 h-24 flex items-end justify-end">
            <p className="text-6xl font-light break-all text-gray-900 dark:text-white" style={{lineHeight: '1.2'}}>
              {displayValue}
            </p>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <CalculatorButton onClick={clearDisplay} variant="special">C</CalculatorButton>
            <CalculatorButton onClick={backspace} variant="special"><Eraser size={28} /></CalculatorButton>
            <CalculatorButton onClick={() => handleOperator("/")} variant="default">/</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator("*")} variant="default">*</CalculatorButton>
            
            <CalculatorButton onClick={() => inputDigit("7")}>7</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit("8")}>8</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit("9")}>9</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator("-")} variant="default">-</CalculatorButton>

            <CalculatorButton onClick={() => inputDigit("4")}>4</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit("5")}>5</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit("6")}>6</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator("+")} variant="default">+</CalculatorButton>

            <CalculatorButton onClick={() => inputDigit("1")}>1</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit("2")}>2</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit("3")}>3</CalculatorButton>
            <CalculatorButton onClick={handleEquals} variant="default" className="row-span-2">=</CalculatorButton>

            <CalculatorButton onClick={() => inputDigit("0")} className="col-span-2">0</CalculatorButton>
            <CalculatorButton onClick={inputDecimal}>.</CalculatorButton>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Calculator;
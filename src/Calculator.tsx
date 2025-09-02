import React, { useState, useEffect } from "react";
import "./index.css";
const Calculator = () => {
  const [input, setInput] = useState("0");
  const [output, setOutput] = useState("0");

  const clearInput = () => {
    setInput("0");
  };
  const handleClick = (value: string) => {
    if (input === "0" && value.at(-1)?.match(/[\\+%\-\\*\\/]/)) {
      return;
    }
    if (
      value.at(-1)?.match(/[\\+%\-\\*\\/]/) &&
      input.at(-1)?.match(/[\\+%\-\\*\\/]/)
    ) {
      return;
    }
    setInput((prev) => (prev === "0" ? value : prev + value));
  };
  useEffect(() => {
    if (input.at(-1)?.match(/[\\+%\-\\*\\/]/)) return;
    setOutput(eval(input).toString());
  }, [input]);
  const handleEqual = () => {
    if (input.at(-1)?.match(/[\\+%\-\\*\\/]/)) return;
    setInput(output);
  };
  const handleChangeSign = () => {
    if (input.at(-1)?.match(/[\\+%\-\\*\\/]/)) return;
    if (input === "0") return;
    const lastDigit = input.at(-1);
    setInput((prev) => prev.slice(0, -1) + "-" + lastDigit);
  };

  return (
    <div className="bg-gray-950 text-white h-screen flex flex-col w-full ">
      <div className="flex-1  flex flex-col items-end justify-end p-10 text-4xl font-semibold gap-5">
        <div>{output}</div>
        <div className="text-white text-8xl text-right bg-transparent w-full">
          {input}
        </div>
      </div>
      <div className="flex-2 flex flex-col gap-10 p-10  ">
        <div className=" flex gap-10 flex-1">
          <span className={styles.op_circle} onClick={() => clearInput()}>
            <h1 className="text-2xl font-semibold">AC</h1>
          </span>
          <span className={styles.op_circle} onClick={() => handleChangeSign()}>
            <h1 className="text-2xl font-semibold">+/-</h1>
          </span>
          <span className={styles.op_circle} onClick={() => handleClick("%")}>
            <h1 className="text-2xl font-semibold">%</h1>
          </span>
          <span className={styles.op_circle} onClick={() => handleClick("/")}>
            <h1 className="text-3xl font-semibold">÷</h1>
          </span>
        </div>
        <div className=" flex gap-10 flex-1">
          <span
            className={styles.number_circle}
            onClick={() => handleClick("7")}
          >
            <h1 className="text-2xl font-semibold">7</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick("8")}
          >
            <h1 className="text-2xl font-semibold">8</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick("9")}
          >
            <h1 className="text-2xl font-semibold">9</h1>
          </span>
          <span className={styles.op_circle} onClick={() => handleClick("*")}>
            <h1 className="text-2xl font-semibold">X</h1>
          </span>
        </div>
        <div className=" flex gap-10 flex-1">
          <span
            className={styles.number_circle}
            onClick={() => handleClick("4")}
          >
            <h1 className="text-2xl font-semibold">4</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick("5")}
          >
            <h1 className="text-2xl font-semibold">5</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick("6")}
          >
            <h1 className="text-2xl font-semibold">6</h1>
          </span>
          <span className={styles.op_circle} onClick={() => handleClick("-")}>
            <h1 className="text-2xl font-semibold">-</h1>
          </span>
        </div>
        <div className=" flex gap-10 flex-1">
          <span
            className={styles.number_circle}
            onClick={() => handleClick("1")}
          >
            <h1 className="text-2xl font-semibold">1</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick("2")}
          >
            <h1 className="text-2xl font-semibold">2</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick("3")}
          >
            <h1 className="text-2xl font-semibold">3</h1>
          </span>
          <span className={styles.op_circle} onClick={() => handleClick("+")}>
            <h1 className="text-2xl font-semibold">+</h1>
          </span>
        </div>
        <div className=" flex gap-10 flex-1">
          <span
            className={styles.number_circle + " flex-2"}
            onClick={() => handleClick("0")}
          >
            <h1 className="text-2xl font-semibold">0</h1>
          </span>
          <span
            className={styles.number_circle}
            onClick={() => handleClick(".")}
          >
            <h1 className="text-2xl font-semibold">.</h1>
          </span>

          <span className={styles.op_circle} onClick={() => handleEqual()}>
            <h1 className="text-2xl font-semibold">=</h1>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

const styles = {
  op_circle:
    "flex-1 bg-[#ff9d0a] flex items-center justify-center   rounded-full",
  number_circle:
    "flex-1 bg-gray-800 flex items-center justify-center   rounded-full ",
};

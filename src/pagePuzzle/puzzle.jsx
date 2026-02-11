import numbers from "../constants/numbers";
import { useState } from "react";
import { buildLargestPuzzleChain } from "../function/ buildLargestPuzzleChain";
import styles from "./puzzle.css";

export const Puzzle = () => {
  const [result, setResult] = useState("");
  const [resultFile, setResultFile] = useState("");
  const [fileText, setFileText] = useState([]);
  const [isDisabled, setIsDisabled] = useState(true);

  function addFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setIsDisabled(false);
    const reader = new FileReader();

    reader.onload = (event) => {
      const arr = event.target.result
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      setFileText(arr);
      console.log(arr);
    };

    reader.readAsText(file);
  }
  return (
    <div className="mainPage">
      <div className="puzzleContainer">
        <div className="resultContainer">
          <p> Приклад з наданого файлу (144 елементи) </p>
          <button onClick={() => setResult(buildLargestPuzzleChain(numbers))}>
            Запустити пошук ланцюжка
          </button>
          <div className="result">{result}</div>
          <div className="length">
            <p>Length: {result.length}</p>
          </div>
        </div>
        <hr />

        <div className="resultContainer">
          <div>
            <p>Завантажи новий файл</p>
          </div>
          <div className="fileContainer ">
            <input
              className="input"
              type="file"
              id="myFile"
              accept=".txt"
              onChange={addFile}
            />
          </div>
          <button
            disabled={isDisabled}
            onClick={() => setResultFile(buildLargestPuzzleChain(fileText))}
          >
            Запустити пошук ланцюжка
          </button>
          <div className="result">{resultFile}</div>
          <div className="length">
            <p>Length: {resultFile.length} </p>
          </div>
        </div>
      </div>
    </div>
  );
};

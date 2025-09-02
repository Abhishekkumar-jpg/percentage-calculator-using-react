import React, { useState } from "react";

const Form = () => {
  const [num1, setnum1] = useState("");
  const [num2, setnum2] = useState("");
  const [num3, setnum3] = useState("");
  const [num4, setnum4] = useState("");
  const [num5, setnum5] = useState("");
  const [display, setdisplay] = useState("");

  const Result = (k) => {
    k.preventDefault();
    let a = Number(num1);
    let b = Number(num2);
    let c = Number(num3);
    let d = Number(num4);
    let e = Number(num5);
    let percentage = ((a + b + c + d + e) / 500) * 100;

    setdisplay(percentage);
  };

  const Reset = (k) => {
    k.preventDefault();
    setnum1("");
    setnum2("");
    setnum3("");
    setnum4("");
    setnum5("");
    setdisplay("");
  };

  return (
    <div className="form-container">
      <h1 id="title">Percentage Calculator</h1>
      <form>
        <div>
          <label htmlFor="marks1">English Marks :</label>
          <input
            type="text"
            id="marks1"
            value={num1}
            onChange={(e) => setnum1(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="marks2">Hindi Marks :</label>
          <input
            type="text"
            id="marks2"
            value={num2}
            onChange={(e) => setnum2(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="marks3">Math Marks :</label>
          <input
            type="text"
            id="marks3"
            value={num3}
            onChange={(e) => setnum3(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="marks4">Science Marks :</label>
          <input
            type="text"
            id="marks4"
            value={num4}
            onChange={(e) => setnum4(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="marks5">Economics Marks :</label>
          <input
            type="text"
            id="marks5"
            value={num5}
            onChange={(e) => setnum5(e.target.value)}
          />
        </div>
        <br />
        <button type="submit" onClick={Result}>
          Percentage
        </button>
        <button type="submit" onClick={Reset} id="reset-button">
          Reset
        </button>
      </form>
      <br />
      <center>
        <h1>{display}</h1>
      </center>
    </div>
  );
};

export default Form;

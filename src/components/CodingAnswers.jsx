import React from "react";
import "./CodingAnswers.css";

export default function CodingAnswers() {
  return (
    <div className="cq-page">

      {/* Page Title */}
      <h1 className="cq-title">
        <span className="cq-red">Coding</span>{" "}
        <span className="cq-blue">Question</span>
      </h1>

      {/* Question Card */}
      <div className="cq-card">

        <h3 className="cq-question-title">
          1. First And Last Position Of An Element In Sorted Array
        </h3>

        {/* Problem Statement */}
        <p className="cq-heading">Problem Statement</p>

        <p className="cq-text">
          You Have Been Given A Sorted Array/List ARR Consisting Of ‘N’ Elements.
          You Are Also Given An Integer ‘K’.
          <br /><br />
          Now, Your Task Is To Find The First And Last Occurrence Of ‘K’ In ARR.
        </p>

        {/* Notes */}
        <p className="cq-heading">Note :</p>

        <ol className="cq-text">
          <li>
            If ‘K’ Is Not Present In The Array, Then The First And The Last
            Occurrence Will Be -1.
          </li>
          <li>ARR May Contain Duplicate Elements.</li>
        </ol>

        {/* Example */}
        <p className="cq-text">
          For Example, If ARR = [0, 1, 1, 5] And K = 1, Then The First And Last
          Occurrence Of 1 Will Be 1 (0 - Indexed) And 2.
        </p>

        <p className="cq-heading">
          Detailed Explanation ( Input/Output Format, Notes, Images )
        </p>

        <p className="cq-footer">Keyboard_arrow_down</p>

        {/* Input Format */}
        <p className="cq-heading">Input Format</p>

        <p className="cq-text">
          The First Line Of Input Contains An Integer 'T' Which Denotes The Number
          Of Test Cases Or Queries To Be Run. Then The Test Cases Follow.
        </p>

        <p className="cq-text">
          The First Line Of Each Test Case Contains Two Single-Space Separated
          Integers 'N' And 'K', Respectively.
        </p>

        <p className="cq-text">
          The Second Line Of Each Test Case Contains 'N' Single Space-Separated
          Integers Denoting The Elements Of The Array/List ARR.
        </p>

        {/* Output Format */}
        <p className="cq-heading">Output Format :</p>

        <p className="cq-text">
          Return Two Single-Space Separated Integers Denoting The First And The
          Last Occurrence Of 'K' In ARR, Respectively.
        </p>

        {/* Note */}
        <p className="cq-heading">Note:</p>

        <p className="cq-text">
          You Do Not Need To Print Anything; It Has Already Been Taken Care Of.
          Just Implement The Given Function.
        </p>

        {/* Constraints */}
        <p className="cq-heading">Constraints:</p>

        <p className="cq-text">1 &lt;= T &lt;= 100</p>
        <p className="cq-text">1 &lt;= N &lt;= 5000</p>
        <p className="cq-text">0 &lt;= K &lt;= 10^5</p>
        <p className="cq-text">0 &lt;= ARR[i] &lt;= 10^5</p>

        <p className="cq-text" style={{ marginTop: "20px" }}>
          Time Limit : 1 Second
        </p>

        {/* Sample Input 1 */}
        <p className="cq-heading" style={{ marginTop: "30px" }}>
          Sample Input 1:
        </p>

        <p className="cq-text">2</p>
        <p className="cq-text">6 3</p>
        <p className="cq-text">0 5 5 6 6 6</p>
        <p className="cq-text">8 2</p>
        <p className="cq-text">0 0 1 1 2 2 2 2</p>

        {/* Sample Output 1 */}
        <p className="cq-heading" style={{ marginTop: "30px" }}>
          Sample Output 1:
        </p>

        <p className="cq-text">-1 -1</p>
        <p className="cq-text">4 7</p>

        {/* Explanation */}
        <p className="cq-heading" style={{ marginTop: "30px" }}>
          Explanation Of Sample Output :
        </p>

        <p className="cq-text">
          For The First Test Case, 3 Is Not Present In The Array. Hence The First
          And Last Occurrence Of 3 Is -1 And -1.
        </p>

        <p className="cq-text">
          For The Second Test Case, The First Occurrence Of 2 Is At Index 4 And
          Last Occurrence Is At Index 7.
        </p>

        {/* Sample Input 2 */}
        <p className="cq-heading" style={{ marginTop: "30px" }}>
          Sample Input 2:
        </p>

        <p className="cq-text">2</p>
        <p className="cq-text">4 0</p>
        <p className="cq-text">0 0 0 0</p>
         <p className="cq-text">1 2</p>
         <p className="cq-text">2</p>

        {/* Sample Output 2 */}
        <p className="cq-heading" style={{ marginTop: "30px" }}>
          Sample Output 2:
        </p>

        <p className="cq-text">0 3</p>
        <p className="cq-text">0 0</p>

      </div>
    </div>
  );
}

import React from "react";
import "./ProgressLine.scss";
import type { IParcent } from "../Ui.type";

const ProgressLine = ({ parsent }: IParcent) => {
  const clamped = Math.max(0, Math.min(parsent, 100));

  return (
    <>
      <div
        className="goal goal__progres-line"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-label={`Progress ${Math.floor(parsent)}%`}
        style={
          {
            "--progress": `${clamped}%`,
            "--bg-color": parsent > 100 ? "#EF4444" : "#00B894",
            "--text-color-parcent": parsent >= 90 ? "#fff" : "#64748B",
          } as React.CSSProperties
        }
      >
        <span className="goal__parsent">{Math.floor(parsent)}%</span>
      </div>
    </>
  );
};

export default ProgressLine;

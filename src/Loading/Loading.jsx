import React from "react";
import { FadeLoader } from "react-spinners";

const Loading = () => {
  return (
    <div
      className="flex items-center justify-center h-screen"
    >
      <FadeLoader color="#6679E0" />
    </div>
  );
};

export default Loading;

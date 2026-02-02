import React from "react";
import "./App.css";
import LeftSidebar from "./components/LeftSidebar";
import RightContent from "./components/RightContent";

function App() {
  return (
    <div className="resume">
      <LeftSidebar />
      <RightContent />
    </div>
  );
}

export default App;

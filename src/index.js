import React from "react";
import ReactDOM from "react-dom/client";
import { TooltipProvider } from "./components/ui/tooltip";
import TimelinePage from "./features/timeline/TimelinePage";

function App() {
  return (
    <TooltipProvider>
      <TimelinePage />
    </TooltipProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
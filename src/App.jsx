import { Routes, Route, Navigate } from "react-router-dom";
import Gate from "@/page/Gate";
import Work from "@/page/Work";
import PopupProvider from "@/context/PopupProvider";
import { PopupRoot, ScrollTop } from "@/layout";
import { MotionConfig } from "motion/react";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PopupProvider>
        <ScrollTop />
        <div className="wrapper">
          <div className="container">
            <Routes>
              <Route path="/gate" element={<Gate />} />
              <Route path="/gate/work" element={<Work />} />
              <Route path="*" element={<Navigate to="/gate" replace />} />
            </Routes>
          </div>
        </div>
        <PopupRoot />
      </PopupProvider>
    </MotionConfig>
  );
}

export default App;

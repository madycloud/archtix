import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { Toaster } from "sonner";
import CustomCursor from "@/components/CustomCursor";

function App() {
  return (
    <div className="App grain">
      <CustomCursor />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#111111",
            color: "#F7F7F5",
            border: "1px solid #111111",
            borderRadius: 0,
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: 12,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

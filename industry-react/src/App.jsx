import React from "react";
import MainRoutes from "./routes/MainRoutes";
import Navbar from "./components/Navbar";

const App = () => {
  return (
   <div className="h-screen w-screen bg-gray-800 text-white font-thin py-10 px-2">
      <Navbar />
      <MainRoutes />
    </div>
  );
};

export default App;

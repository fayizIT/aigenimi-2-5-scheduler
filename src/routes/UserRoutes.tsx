import { Suspense, memo } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import ScriptWritingDemo from "../components/examples/Example";
import ParagonEntryForm from "../pages/ParagonEntryForm"; 


const AppRoutes = memo(() => {
  return ( 

    <Router>
      <Suspense>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<ParagonEntryForm />} /> 
        </Routes>
      </Suspense>
    </Router>
  );
});

export default AppRoutes;

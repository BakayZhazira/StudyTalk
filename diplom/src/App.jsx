import { BrowserRouter as Router, Routes, Route } 
from "react-router-dom"; 
import Header from "./components/Header/Header.jsx";
import Sidebar from "./components/Sidebar/Sidebar.jsx"; 
import Rooms from "./Pages/Rooms.jsx"; 
import Questions from "./Pages/Questions.jsx"; 
import Tests from "./Pages/Tests.jsx"; 
import Rating from "./Pages/Rating.jsx"; 
function App() {
     return (
         <Router>
             <div style={{ display: "flex", minHeight: "100vh" }}>
             <Sidebar /> <div style={{ flex: 1 }}> 
            <Header /> <main style={{ padding: "20px" }}> 
            <Routes> 
            <Route path="/" element={<Rooms />} /> 
            <Route path="/rooms" element={<Rooms />} /> 
            <Route path="/questions" element={<Questions />} /> 
            <Route path="/tests" element={<Tests />} /> 
            <Route path="/rating" element={<Rating />} />
             </Routes> </main> </div> </div> 
            </Router> ); } export default App;
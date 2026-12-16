import { Route, Routes } from 'react-router-dom';
import './App.css';
import LoginPage from './pages/login/Login-page';
import HomePage from './pages/home/Home-page';
// import LevelsPage from './pages/levels/Levels-page';
import ContentPage from './pages/content/Content-page';
import SouraPage from './pages/content_soura/Soura-Page';
import LeafIconPage from './pages/LeafIconPage';
import { useState } from 'react';

function App() {
  const [sound, setSound] = useState(true);

  const toggleSound = () => {
    setSound(!sound);
  };
  return (
    <>
    <Routes>
      <Route path='/login' element={<LoginPage/>}/>
      <Route path='/' element={<HomePage sound={sound} toggleSound={toggleSound}/>}/>
      {/* <Route path='/levels/:id' element={<LevelsPage/>}/> */}
      <Route path='/levels/:id' element={<SouraPage/>}/>
      <Route path='/levels/:id/icon/:iconId' element={<LeafIconPage/>}/>
      <Route path='/levels/:id/:ids' element={<ContentPage sound={sound} toggleSound={toggleSound}/>}/>
    </Routes>
    </>
    
  );
}

export default App;

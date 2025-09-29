import React from 'react';
import 'aframe';
import './App.css';

declare global {
  interface Window {
    AFRAME: any;
  }
}

import Login from './components/login';

function App() {
  return (
    <div className="App" style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <a-scene embedded style={{ width: '100vw', height: '100vh' }}>
        <a-entity>
          <a-entity
            geometry="primitive: sphere; radius: 100"
            material="shader: flat; src: /playa.jpg; side: back"
            scale="-1 1 1"
            rotation="0 -90 0"
          ></a-entity>
        </a-entity>
        {}
        <Login />
      </a-scene>
    </div>
  );
}

export default App;

import { Canvas } from '@react-three/fiber'
import { XR, XRDomOverlay, createXRStore } from '@react-three/xr'
import { useState } from 'react'
import './App.css'

const store = createXRStore()


function App() {
  // const [red, setRed] = useState(false)
  const [bool, setBool] = useState(false)


  return (
    <>
     <button onClick={() => store.enterAR()}>Enter AR</button>
      <Canvas>
        <XR store={store}>
              <XRDomOverlay
            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <div
              style={{ backgroundColor: bool ? 'red' : 'green', padding: '1rem 2rem' }}
              onClick={() => setBool((b) => !b)}
            >
            Hello World
            </div>
          </XRDomOverlay>
          {/* <mesh pointerEventsType={{ deny: 'grab' }} onClick={() => setRed(!red)} position={[0, 1, -1]}>
            <boxGeometry />
            <meshBasicMaterial color={red ? 'red' : 'blue'} />
          </mesh> */}
        </XR>
      </Canvas>
    </>
  )
}

export default App

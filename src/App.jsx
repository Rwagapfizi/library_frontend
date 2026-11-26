import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LibraryFooter from './components/LibraryFooter'
import LibraryHeader from './components/LibraryHeader'
import LibraryMain from './components/LibraryMain'
import LibraryLogin from './components/LibraryLogin'
import Office from './components/Office'
import Offices from './components/Offices'
import { Route, Routes } from 'react-router'

function App() {
    const [count, setCount] = useState(0)

    return (
        <div>
            {/* <LibraryHeader /> */}

            {/* <LibraryMain /> */}
            {/* <LibraryLogin /> */}

            {/* <Office /> */}
            {/* <Offices />*/}
            <Routes>
                <Route path='/' element={<LibraryLogin />}/>
                <Route path='/office' element={<Office />}/>
                <Route path='/main' element={<LibraryMain  />}/>

            </Routes>

            {/* <LibraryFooter /> */}
        </div>
    )
}

export default App

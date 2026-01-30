import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';

import Startseite from './pages/startseite/startseite.jsx';
import Impressum from './pages/impressum/impressum.jsx';
import Datenschutz from './pages/datenschutz/datenschutz.jsx';
import Nutzungsbedingungen from './pages/nutzungsbedingungen/nutzungsbedingungen.jsx';
import Spenden from "./pages/spenden/spenden.jsx";



function Index() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Startseite />} />
                <Route path="impressum" element={<Impressum />}/>
                <Route path="datenschutz" element={<Datenschutz />}/>
                <Route path="nutzungsbedingungen" element={<Nutzungsbedingungen />}/>
                <Route path="spenden" element={< Spenden />}/>
            </Routes>
        </BrowserRouter>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Index />);

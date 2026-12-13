// Isolated UI harness. Not a replacement for Next/OpenNext integration tests.
import React from 'react';
import { createRoot } from 'react-dom/client';
import { RebirthHome } from '../../src/components/rebirth/inicio';
import { CATALOGO } from '../../src/lib/mi-universo/catalogo';
import '../../src/components/rebirth/rebirth.css';
createRoot(document.getElementById('root')!).render(<RebirthHome catalogo={CATALOGO}/>);

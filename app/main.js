// Boot: render the page for the current hash, re-render on hash change.
import { render } from './views.js';

window.addEventListener('hashchange', render);
render();

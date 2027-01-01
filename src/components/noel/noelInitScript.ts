export const NOEL_STORAGE_KEY = 'noel'

// Runs before first paint, so visitors who turned the theme off don't see it flash
export const noelInitScript = `try{var n=localStorage.getItem('${NOEL_STORAGE_KEY}');if(n==='on'||n==='off')document.documentElement.dataset.noel=n}catch(e){}`

const STORAGE_KEY = 'kanban_board_v1';


export function saveBoardToStorage(board){
try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(board)); }catch(e){ console.warn('storage save failed', e); }
}


export function loadBoard(){
try{
const raw = localStorage.getItem(STORAGE_KEY);
if(!raw) return null;
return JSON.parse(raw);
}catch(e){ console.warn('storage load failed', e); return null; }
}
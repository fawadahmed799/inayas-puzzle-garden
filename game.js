(() => {
  const board = document.querySelector('#board'), movesEl = document.querySelector('#moves'), bestEl = document.querySelector('#best'), message = document.querySelector('#message');
  const goal = [1,2,3,4,5,6,7,8,0]; let tiles = [...goal], moves = 0, locked = false;
  const adjacent = i => [i-3,i+3,...(i%3 ? [i-1] : []),...(i%3<2 ? [i+1] : [])].filter(n => n>=0 && n<9);
  const draw = () => { board.innerHTML=''; tiles.forEach((v,i)=>{const b=document.createElement('button');b.className='tile'+(v?'':' empty');b.textContent=v||'';b.setAttribute('aria-label',v?`Tile ${v}`:'Empty space');b.disabled=!v||locked;b.onclick=()=>move(i);board.append(b)});movesEl.textContent=moves;bestEl.textContent=localStorage.getItem('inayaPuzzleBest')||'—' };
  function move(i){if(locked||!adjacent(tiles.indexOf(0)).includes(i))return;[tiles[i],tiles[tiles.indexOf(0)]]=[tiles[tiles.indexOf(0)],tiles[i]];moves++;draw();if(tiles.every((v,n)=>v===goal[n])){locked=true;const old=Number(localStorage.getItem('inayaPuzzleBest'))||Infinity;if(moves<old)localStorage.setItem('inayaPuzzleBest',moves);message.textContent=`Garden restored in ${moves} moves! Great thinking, Inaya! 🌷`;draw()}}
  function shuffle(){tiles=[...goal];for(let n=0;n<160;n++){const options=adjacent(tiles.indexOf(0));const i=options[Math.floor(Math.random()*options.length)];[tiles[i],tiles[tiles.indexOf(0)]]=[tiles[tiles.indexOf(0)],tiles[i]]}moves=0;locked=false;message.textContent='Slide the tiles into number order.';draw()}
  document.querySelector('#shuffle').onclick=shuffle;shuffle();
})();

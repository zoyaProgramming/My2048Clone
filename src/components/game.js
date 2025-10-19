
import React, { createContext, createRef, useEffect, useRef, useState , setState} from "react";
import { tilePositionInsideBoard , createOrderedArray, getCoordinatesByIndex, getIndexByCoordinates, getRandomTilesLocation, calculatePositionByIndex} from "../functions/helperFunctions";


let animations = [];
export default class Game extends React.Component{
  background_canvas = createRef(); // renders the background tiles, doesnt change
  upper_layer = createRef(); // renders the animated, filled in tiles
  CANVAS_SIZE =  450;
  tileGap = 10;
  tileSize = 100;
  onKeyPress;
  colors = {
    canvasBG: "rgb(151, 124, 96)",
    tileBG: " rgb(194, 169, 154)"
  }
  tileMovementOrders;
  fps = 30;
  num_ms = 1000;
  num_renders;

  
  constructor(props){
    super(props);
    // initialize the board with some random values
    let arr = Array.apply(null, Array(16));
    arr[12] = { val: 2, css: [], changed: false };  
    arr[14] = { val: 2, css: [], changed: false };  
    this.num_renders = (this.num_ms/ 1000)*this.fps
    // let orderedNodesArray = createOrderedArray( 3, 1, 0)right
    // let orderedNodesArray = createOrderedArray( 0, -1, 0) left
    // let orderedNodesArray = createOrderedArray( 3, 0, 1)down 
    // let orderedNodesArray = createOrderedArray( 0, 0, -1) up
    this.tileMovementOrders = {
      slideRight:  createOrderedArray( 3, 1, 0),
      slideLeft: createOrderedArray( 0, -1, 0),
      slideDown: createOrderedArray( 3, 0, 1),
      slideUp: createOrderedArray(0, 0, -1)
    }
    this.state = { 
      arr: arr,
      taken: [0,2], //stores the indexes of the currently taken spots
      numFree: 14,  // the number of spots that aren't taken currently
      score: 2
    }
    this.onKeyPress = this.onKeyPress.bind(this);
  }
  render(){
    return (
      <>
    <canvas ref={this.background_canvas}height={this.CANVAS_SIZE} width={this.CANVAS_SIZE}style={{position: 'absolute', left: 0, right: 0, zIndex: 0}}></canvas>
    <canvas ref={this.upper_layer}height={this.CANVAS_SIZE} width={this.CANVAS_SIZE}style={{position: 'absolute', left: 0, right: 0, zIndex: 0}}></canvas>
      </>
    )
  }
  onKeyPress (event) {
    this.moveAndAnimateTiles(event)
  }
  componentDidMount(){
    this.drawBackground();
    this.drawUpperTiles();
    const self = this;
    document.addEventListener("keydown", this.onKeyPress);
  }
  componentDidUpdate(prevProps, prevState){
    //console.log("changed")
  //  console.log(this.prevState.arr)
    if(this.state.arr != prevState.arr){
      this.renderAnimations(prevState);
    }
  }
  // animation functions: 
  moveAndAnimateTiles(event){ 
      //setRefresh(refresh + 1);
      let potentialValues = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
      if(!potentialValues.includes(event.code)){
        return null; // ignore other keycodes
      }
      const prevState = this.state;
      const nextState = this.getStateAfterMovement(event.code);
     /// this.renderAnimations(prevState, nextState)
     // this.setState(nextState)
      // TODO : refactor
    /*  const upper_layer = this.upper_layer.current
      
      const tileSize = this.tileSize;
      let interval;
      let i = 0;

      const num_ms = 1000;
      const fps = 30; // 
      const num_renders = (num_ms/1000) * fps; // s * frames/s*/
      
     
      
    //  interval = setInterval(mov, , num_renders, i);
    const num_ms = this.num_ms;
    const fps = this.fps // 
    const num_renders = this.num_renders;
      
        let stateWithNewTiles = getRandomTilesLocation(nextState);
    
        this.renderAnimations(prevState, stateWithNewTiles)
        this.setState(stateWithNewTiles);
     
    //  document.removeEventListener("keydown", this.onKeyPress)
      //pickRandom(state, setState)
  }
  renderAnimations(prevState, nextState){
    const upper_layer = this.upper_layer.current;
    const tileSize = this.tileSize, tileGap = this.tileGap;
    let arr = prevState.arr;
    const transf = nextState.transf;
    const num_ms = this.num_ms;
    const fps = this.fps // 
    const num_renders = this.num_renders;
    let i = 1;

    
    const calculateDelta = (tile, index) => {
      if(Array.isArray(transf) && !isNaN(transf[index])){
        const delta = tileSize + tileGap;
        let [targetX, targetY] = getCoordinatesByIndex(transf[index], 4);
        tile.coordsDelta = [(delta * (targetX - tile.posX)), (delta * (targetY - tile.posY))];
        if(isNaN(tile.coordsDelta[0]) || isNaN(tile.coordsDelta[1])){
          throw new Error("error getting the change in pixels for tile " + index + "'s movement: One of the deltas is NaN")
        }
      }
    }
    console.log(arr)
    console.log(nextState.arr)
    arr.map((tile, index)=>{
      this.calculatePositionByIndex(tile, index);
      calculateDelta(tile, index);
    })

    const ctx = upper_layer.getContext("2d");
    const intervalID= setInterval(() => {
        ctx.clearRect(0,0, upper_layer.width, upper_layer.height)
        ctx.font = '7vw sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        arr.map((tile, index ) => {
          if ((tile==null || tile == undefined) && (Array.isArray(transf)))  {
            // nothing there, nothing added
            return null;
          } else if (tile && Array.isArray(transf) && !isNaN(transf[index])) {
            let val = i<num_renders?tile.val:nextState.arr[transf[index]].val;

            let [posX, posY] = tile.coords;
            let [deltaX, deltaY] = tile.coordsDelta

            tile.coords = [posX + deltaX/num_renders, posY + deltaY/num_renders];
            ctx.fillStyle = `rgb(${255},${228/Math.log2(val)}, ${200/Math.log2(val)})`;
            ctx.beginPath();
            ctx.roundRect(tile.coords[0], tile.coords[1], tileSize, tileSize, 10);
            ctx.fill();
            ctx.fillStyle="black";
            ctx.fillText(val, (tile.coords[0] + tileSize/2) , (tile.coords[1] + tileSize/2));
            ctx.closePath();
            //let keyframes = [{transform: `translate(${deltaX}px, ${deltaY}px)`}]
          // ref.ref.current.animate(keyframes, {duration: 150, fill: "forwards" });
          } else if (tile){
            this.drawTile(ctx, tile)
          } else if (Array.isArray(nextState.arr) && (nextState.arr[index]) !== undefined && nextState.arr[index] !== null){
            this.calculatePositionByIndex(nextState.arr[index], index)
            this.drawTile(ctx, nextState.arr[index])
          }
        });
        if(i >= num_renders ){
          clearInterval(intervalID)
        }
        i++;
      }, this.num_ms/fps)

  }
  drawTile(ctx, tile){
    let [tileSize, tileGap] = [this.tileSize, this.tileGap]
    ctx.beginPath();
    ctx.fillStyle = `rgb(${255},${228/Math.log2(tile.val)}, ${200/Math.log2(tile.val)})`;
    ctx.roundRect(tile.coords[0], tile.coords[1], tileSize, tileSize, 10);
    ctx.fill();
    ctx.fillStyle="black";
    ctx.fillText(tile.val, (tile.coords[0] + tileSize/2) , (tile.coords[1] + tileSize/2));
    ctx.closePath();
  }

  getStateAfterMovement( code) {
    // for convenience, make local variables for all of the state variables
    let arr = [...this.state.arr];
    let numFree = this.state.numFree;
    let taken = [...this.state.taken];
    let score = this.state.score;
    
    let deltaX=0, deltaY=0;
    let arrayBound = 0; // right to left or left to right
    let animation = [];
    let startToDestMapped = [];
    let orderedNodesArray;// an ordered array that shows the order in which the new tile positions  should be calculated
    switch (code) {
      case "ArrowUp":
        deltaY = -1;
        orderedNodesArray = this.tileMovementOrders.slideUp;
        break;
      case "ArrowDown":
        deltaY = 1;
        orderedNodesArray = this.tileMovementOrders.slideDown;
        arrayBound = 3;
        break;
      case "ArrowRight":
        deltaX = 1;
        arrayBound = 3;
        orderedNodesArray = this.tileMovementOrders.slideRight;
        animation[0] = " animation";
        break;
      case "ArrowLeft":
        deltaX = -1;
        orderedNodesArray = this.tileMovementOrders.slideLeft;
        break;
    }
    for(let tile of arr){
      if(tile !== null && tile !== undefined && typeof tile.val == "number"){
        // note to self: are they ever set to undefined? FIGURE out later
        tile.changed = false; // changedValue
      } 
    }
    let references = {};
    for(let index of orderedNodesArray){ // every index in the gameboard
      function moveTile(arr, index){ 
        let tile = arr[index];
        if (tile !== null && tile !== undefined && typeof tile.val == "number") {
          let temp = tile.val;
          let [posX, posY] = getCoordinatesByIndex(index, 4);
          let isTilePositionInsideBoard = tilePositionInsideBoard(arrayBound, deltaY, posX, posY)
          while (isTilePositionInsideBoard) {
          // while within the bounds of the 2048 tilse
            let a = getIndexByCoordinates(posX, posY);
           
        //    temp = arr[a].val;
            let b = getIndexByCoordinates(posX + deltaX, posY + deltaY);
            let index1 = taken.indexOf(a);
             if(arr[b] == undefined || arr[b] == null){
                // if it's moving to a spot that isn't taken by another tile : ) 
                // if the original 2 are 2 and 5, it will say 2, 5, and 6 are the original 2
                if (index1 >=0){ // remove the current one from the list of taken
                  taken.splice(index1, 1);
                }
                let changed = false;
                if (arr[a].changed){ 
                  // if a has merged with another tile already, 
                  // set the list of references (tiles that map to b) to the list for a
                  // because all of the tiles that move to a now also move to b
                  let existingReferences = references[a]; // the 
                  let originIndex = startToDestMapped.indexOf(a);
                  // gets the og destination
                  if(Array.isArray(existingReferences) && existingReferences.includes(originIndex)){
                    references[b] = Array.isArray(references[b])?references[b]:[];
                    references[b] = existingReferences.concat(references[b]);
                    references[a] = null;
                    changed = true;
                  }
                }
                if(!taken.includes(b)){ // if the next tile is empty, mark it as taken
                  taken[taken.length + 1] = b;
                }
                arr[b] = { val: temp, changed: changed};
                startToDestMapped[index] = b;
                arr[a] = undefined; // TODO: difference between undefined 

                references[b]=[] // the list of indexes that move to b
                references[b][references[b].length] = index; 
            } else if ((arr[b].val !== undefined)&&(arr[b].val == arr[a].val) && arr[a].changed==false && arr[b].changed == false){
              // should merge two tiles
              if (index1 >=0){  
                taken.splice(index1, 1); // remove it from the list of taken elements
              }
              arr[a] = undefined;
              if(!taken.includes(b)){
                taken[taken.length + 1] = b;
              }
              arr[b] = { val: temp + arr[b].val, changed: true };
              startToDestMapped[index] = b;
              // set the list of original index that that merge to b
              references[b] = Array.isArray(references[b])?references[b]:[];
              if(!references[b].includes(index)){
                references[b][references[b].length] = index;
              }
              if(arr[b].val >score){
                score = arr[b].val;
              }
              
            }
            
            posY += deltaY;
            posX += deltaX;
           // isTilePositionInsideBoard = tilePositionInsideBoard(arrayBound, deltaY, posX, posY);
            isTilePositionInsideBoard = tilePositionInsideBoard(arrayBound, deltaY, posX, posY);
          }
          // gives us the transformation;
        } else {
          let indexFound = taken.indexOf(index)
          if(indexFound >= 0){
            taken.splice(indexFound, 1);
          }
        }
      }
      //for(let k = 0;k< 4; k++){
      moveTile(arr, index);
    //}
    }
  //  wtf is this 
    let z = 0;
    // references is the inverse  of start to dest mapped
   //(`original map: ${startToDestMapped}`)
  /*  for(let i = 16; i>0; i--){
      let destination = orderedNodesArray[i];
      let val = references[destination];
      if(val !== null && val != undefined){
        for(let originalPos of val){
          console.log(`original: ${originalPos}, dest: ${destination}`)
          if(!startToDestMapped.includes(originalPos) && originalPos >= 0){
            startToDestMapped[originalPos] = Number.parseInt(destination);
          }
        }
      }
    }*/
    
    for(let a of arr){
      if(a !== null && a !== undefined && typeof a.val == "number"){
        arr[z].changed = false;
      }
      z++;
    }
    taken = JSON.parse(JSON.stringify(taken)).filter(element=> element !==null);
    
    return({arr: JSON.parse(JSON.stringify(arr)), taken: taken, numFree: numFree, transf: [...startToDestMapped], score: score});
    
  }
  createOrderedArray(start, x, y) {
  // normally, the game board array just stores all the values in order 
  // of position on the board
  // when moving tiles in a certain direction, you want to move the row/column closest to the
  // destination first, and move the row/column farthest from the destination last  
  // this function orders the indexes in terms of these directions
  let q = []
  if(start == 0){ // right to left, up to down
    for(let i = 0; i< 4; i++){ // left to right 
      {
        let len = q.length;
        if(x == 0){
          q[len] = getIndexByCoordinates(0, i, 4);
          q[len+1] = getIndexByCoordinates(1, i, 4);
          q[len+2] = getIndexByCoordinates(2, i, 4);
          q[len+3]  = getIndexByCoordinates(3, i, 4);
        } else {
          q[len] = getIndexByCoordinates(i, 0, 4);
          q[len+1] = getIndexByCoordinates(i, 1, 4);
          q[len+2]= getIndexByCoordinates(i, 2, 4);
          q[len+3]  = getIndexByCoordinates(i, 3, 4);
        }
      }

    }
  } else if(start == 3){
    for(let i = 3; i>= 0; i--){
      let len = q.length;
      {  if(x == 0){
          q[len] = getIndexByCoordinates(0, i, 4);
          q[len+1] = getIndexByCoordinates(1, i, 4);
          q[len+2] = getIndexByCoordinates(2, i, 4);
          q[len+3]  = getIndexByCoordinates(3, i, 4);
        } else {
          q[len] = getIndexByCoordinates(i, 0, 4);
          q[len+1] = getIndexByCoordinates(i, 1, 4);
          q[len+2]= getIndexByCoordinates(i, 2, 4);
          q[len+3]  = getIndexByCoordinates(i, 3, 4);
        }
      }
    }
  }
  //
  return q;
}
  componentDidUpdate(){
  }
  drawBackground(){
    const ctx = this.background_canvas.current.getContext("2d");
    ctx.fillStyle = this.colors.canvasBG;
    ctx.fillRect(0, 0, this.CANVAS_SIZE, this.CANVAS_SIZE);
    let [x, y] = [this.tileGap, this.tileGap];
    ctx.fillStyle = this.colors.tileBG;
    for(let i = 0; i < 4; i++){
      for(let j = 0; j < 4; j++){
        ctx.beginPath();
        ctx.roundRect(x, y, this.tileSize, this.tileSize, 10);
        ctx.fill();
        x += this.tileSize + this.tileGap;
      }
      [x, y] = [this.tileGap, y + this.tileSize + this.tileGap];
    }
  }
  drawUpperTiles(){
    const ctx = this.upper_layer.current.getContext("2d");
    ctx.font = '7vw sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for(let i = 0; i< 16; i++){
      const tile = this.state.arr[i];
      if(this.state.arr[i] != null){
        let color = `rgb(${255},${228/Math.log2(tile.val)}, ${200/Math.log2(tile.val)})`;
        ctx.fillStyle = color;
        let[xIndex, yIndex] = [ i%4, (Math.floor(i/4))];
        let[x, y] = [this.tileGap + (this.tileGap + this.tileSize) * (xIndex), this.tileGap + (this.tileGap + this.tileSize) * (yIndex)];
       
        ctx.beginPath();
        ctx.roundRect(x, y, this.tileSize, this.tileSize, 10);
        ctx.fill();
        // draw the value on the tile
        ctx.fillStyle = 'black';
        ctx.fillText(tile.val, (x + this.tileSize/2) , (y + this.tileSize/2));
      }
    }
  }
  calculatePositionByIndex(tile, index) {
    if(tile == null || tile== undefined){
      return null;
    }
    let matrixCoords  = getCoordinatesByIndex(index, 4);
    tile.posX = matrixCoords[0];  tile.posY = matrixCoords[1];
    tile.coords = [this.tileGap + (matrixCoords[0]) * ( this.tileGap + this.tileSize), this.tileGap + (matrixCoords[1]) * (this.tileGap + this.tileSize)]
}
}
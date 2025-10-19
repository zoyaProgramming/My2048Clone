
export function tilePositionInsideBoard(arrayBound, deltaY, posX, posY){
  if (arrayBound == 0 && deltaY == 0){  // the position of the tiles is decreasing(left, up)
    return posX > arrayBound; 
  } else if (arrayBound==0){
    return posY > arrayBound;
  } else if( deltaY == 0){ // the position of the tiles is increasing(right, down)
    console.log("case 3")
    return posX < arrayBound;
  } else {
    return posY < arrayBound;
  }
}

export function createOrderedArray(start, x, y) {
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



export function getIndexByCoordinates(x, y, size = 4) {
  return y * size + x;
}

export function getCoordinatesByIndex(index, size) {
  // returns an x + y position from an array index
  let x = index % size;
  return [x, Math.floor(index/ size)];
}

/*function getChangePixels(destinationIndex){
                const delta = tileSize + tileGap;
               // let [posX, posY] = getCoordinatesByIndex(index, 4);
                let [targetX, targetY] = getCoordinatesByIndex(destinationIndex, 4);

              //  console.log(`posX: ${posX}, posY: ${posY}, destX:  ${targetX} destY:${targetY}`)
                let result = [(delta * (targetX - posX)), (delta * (targetY - posY))];
                if(isNaN(result[0]) || isNaN(result[1])){
                  throw new Error("error getting the change in pixels for tile " + index + "'s movement: One of the deltas is NaN")
                }
                return result;
            };*/


export function getRandomTilesLocation(data) {
  // broken
  // oh my lord 
  let newArr = [...data.arr]
 //let newTaken = [JSON.parse(JSON.stringify(data.taken))]
  let newTaken = [...Object.values(data.taken)]
  // random is the index of the 
  for (let i = 0; i < 1; i++) {
    newTaken = newTaken.sort((elem1, elem2)=> {
      if(elem1==elem2){
        return 0;
      } else if(elem1>elem2){
        return 1;
      } else {
        return -1
      }
    }
    );
    let randomTileIndex = Math.floor(Math.random() * (16 - newTaken.length));
    console.log(newTaken)

    if (newTaken.length && randomTileIndex < newTaken[0]) {
    //  
      newArr[randomTileIndex] = { val: 2 , changed: false};
      newTaken[newTaken.length] = randomTileIndex;
    } else {
      let numEmptyTiles = 0;
      let newIndex = 0;
      
      
      for (let j = 0; (numEmptyTiles <= randomTileIndex && newTaken.length > 0 && j<=16); j++) {
        // x is the number of tiles that aren't taken
        // searches through the array of  
        // 2048 tiles and checks if they're filled
        //  if they're not filled,
        // 7.4 + 12 + 18 + 
        // 
        if (!newTaken.includes(j) && j <= 15 && j>=0) {
          numEmptyTiles++;
  
          newIndex = j;
        } else if(j==16) {
          return { arr: newArr, taken: newTaken, numFree: 0, score: data.score};
          //
        }
      }
      
      newArr[newIndex] = {val: 2, changed: false};
      newTaken[newTaken.length] = newIndex;
    } 
  }
  
  //
  
  return {...data,  arr: newArr, taken: newTaken, numFree: data.numFree - 1, score: data.score};
// setData({ arr: newArr, taken: newTaken, numFree: newTaken.length });
///{ arr: [...arr], numFree: numFree, transf: original}


}


export function calculatePositionByIndex(tile, index, tileGap, tileSize) {
  if(tile == null || tile== undefined){
    return null;
  }
  let matrixCoords  = getCoordinatesByIndex(index, 4);
  tile.posX = matrixCoords[0];  tile.posY = matrixCoords[1];
  tile.coords = [tileGap + (matrixCoords[0]) * ( tileGap + tileSize), tileGap + (matrixCoords[1]) * (tileGap + tileSize)]
}
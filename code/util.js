function findPoint(points, x, y) {}

function buildMap(width, height) {
  let map = [];
  for (var x = 0; x < height; x++) {
    map[x] = [];
    for (var y = 0; y < width; y++) {
      map[x][y] = ".";
    }
  }
  return map;
}

function drawMap(map, points) {
  const newMap = buildMap(map[0].length, map.length);

  for (var i = 0; i < points.length; i++) {
    newMap[points[i].y][points[i].x] = points[i].item;
  }
  console.log(newMap.map((points) => points.join("")).join("\n"));
}

function onlyUnique(value, index, array) {
  return array.indexOf(value) === index;
}


function buildIndex(x, y, height) {
  return y * height + x;
}

const dir = [
  { x: 0, y: -1 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: 1, y: 1 },
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: -1, y: 1 },
];

function calculateH(curr, end) {
  return (end.x - curr.x + (end.y - curr.y)) * 10;
}

const compassDir = [
  { x: 0, y: -1, dir: "n" },
  { x: 1, y: 0, dir: "e" },
  { x: 0, y: 1, dir: "s" },
  { x: -1, y: 0, dir: "w" },
];

function nextPaths(curr, paths, closedPaths, grid) {
  return compassDir
    .map((compass) => {
      const x = curr.x + compass.x;
      const y = curr.y + compass.y;
      if (x >= 0 && x < grid && y >= 0 && y < grid) {
        return {
          index: buildIndex(x, y, grid),
          dir: compass.dir,
        };
      }
      return undefined;
    })
    .filter((next) => next)
    .filter((next) => paths.has(next.index) && !closedPaths.has(next.index));
}

function turns(currDir, nextDir) {
  let dirList;
  switch (currDir) {
    case "n":
      dirList = { n: 0, e: 1, s: 2, w: 3 };
      break;
    case "e":
      dirList = { e: 0, s: 1, w: 2, n: 3 };
      break;
    case "s":
      dirList = { s: 0, w: 1, n: 2, e: 3 };
      break;
    case "w":
      dirList = { w: 0, n: 1, e: 2, s: 3 };
      break;
  }
  return dirList[nextDir];
}


function searchForNum(arr, stringNum, max) {
  if (max == 0) {
    return arr;
  } else {
    let largestNum = -1;
    let lastIndex = -1;

    for (var i = 0; i <= stringNum.length - max; i++) {
      const currNum = parseInt(stringNum[i]);
      if (largestNum < currNum) {
        largestNum = currNum;
        lastIndex = i;
      }
    }

    arr += largestNum;
    const nextString = stringNum.substring(lastIndex + 1);
    return searchForNum(arr, nextString, max - 1);
  }
}

function displacementArray(dir, length) {
  return dir.map((point) => {
    const directions = [];
    for (var i = 1; i <= length; i++) {
      directions.push({ x: point.x * i, y: point.y * i });
    }
    return directions;
  });
}

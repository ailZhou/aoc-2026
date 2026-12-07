window.onload = function () {
  var fileInput = document.getElementById("day03Input");
  var fileDisplayArea = document.getElementById("fileDisplayArea");

  fileInput.addEventListener("change", function (e) {
    var file = fileInput.files[0];
    var textType = /text.*/;

    if (file.type.match(textType)) {
      var reader = new FileReader();

      reader.onload = function (e) {
        const data = parse(reader.result.toString());
        countSquare(data);
      };
      reader.readAsText(file);
    } else {
      fileDisplayArea.innerText = "File not supported!";
    }
  });
};

function parse(data) {
  return data
    .replace(/\n/g, ",")
    .split(",")
    .map((row) => Array.from(row));
}

function countSquare(data) {
  const treePoints = [];
  for (var x = 0; x < data.length; x++) {
    for (var y = 0; y < data[x].length; y++) {
      if (data[x][y] === "#") {
        treePoints.push(`${x}:${y}`);
      }
    }
  }

  const squares = new Set();
  for (var i = 0; i < treePoints.length; i++) {
    const current = treePoints[i];
    const currentX = current.split(":")[0];
    const currentY = parseInt(current.split(":")[1]);
    const topRightCorner = treePoints.filter(
      (tree) => tree.split(":")[0] == currentX && tree != treePoints[i],
    );

    for (const point of topRightCorner) {
      const pointX = point.split(":")[0];
      const pointY = point.split(":")[1];

      const displacementY = Math.abs(parseInt(currentY) - parseInt(pointY));
      const bottomRightCorner = `${parseInt(pointX) + displacementY}:${pointY}`;
      const bottomLeftCorner = `${parseInt(currentX) + displacementY}:${currentY}`;
      const potentialSquare = [
        current,
        point,
        bottomLeftCorner,
        bottomRightCorner,
      ].sort();

      const validSquare = potentialSquare.every((point) =>
        treePoints.includes(point),
      );
      if (validSquare) {
        squares.add(potentialSquare.join());
      }
    }
  }
  console.log(squares.size);
}

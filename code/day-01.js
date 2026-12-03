window.onload = function () {
  var fileInput = document.getElementById("day01Input");
  var fileDisplayArea = document.getElementById("fileDisplayArea");

  fileInput.addEventListener("change", function (e) {
    var file = fileInput.files[0];
    var textType = /text.*/;

    if (file.type.match(textType)) {
      var reader = new FileReader();

      reader.onload = function (e) {
        const data = parse(reader.result.toString());
        // findTopThree(data);
        findLeastThree(data);
      };

      reader.readAsText(file);
    } else {
      fileDisplayArea.innerText = "File not supported!";
    }
  });
};

function parse(data) {
  const newData = data.replace(/\n/g, ",").split(",");
  return newData;
}

function findTopThree(data) {
  const counter = {};
  for(var i = 0; i < data.length; i++){
    if(!counter[data[i]])
      counter[data[i]] = 1;
    else
      counter[data[i]] += 1;
  }
  const sorted = Object.entries(counter).sort(([, a], [, b]) => a - b);
  const lastThree = sorted.slice(-3);

  const total = lastThree.reduce((acc, curr) => parseInt(curr[0]) * acc, 1);
  console.log("findTopThree", total);
}

function findLeastThree(data){
  const counter = {};
  for(var i = 0; i < data.length; i++){
    if(!counter[data[i]])
      counter[data[i]] = 1;
    else
      counter[data[i]] += 1;
  }
  const sorted = Object.entries(counter).sort(([, a], [, b]) => a - b);
  const firstThree = sorted.slice(0, 3);
  const total = firstThree.reduce((acc, curr) => parseInt(curr[0]) * acc, 1);
  console.log("findLeastThree", total);
}
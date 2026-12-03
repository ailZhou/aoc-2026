window.onload = function () {
  var fileInput = document.getElementById("day02Input");
  var fileDisplayArea = document.getElementById("fileDisplayArea");

  fileInput.addEventListener("change", function (e) {
    var file = fileInput.files[0];
    var textType = /text.*/;

    if (file.type.match(textType)) {
      var reader = new FileReader();

      reader.onload = function (e) {
        const data = parse(reader.result.toString());
        count(data);
        farthest(data);
      };
      reader.readAsText(file);
    } else {
      fileDisplayArea.innerText = "File not supported!";
    }
  });
};

function parse(data) {
  const newData = [...data];
  return newData;
}

function count(data){
  const row = ["r", "o", "y", "g", "b", "v"];
  const modified = ["r", ...data]
  var totalIndex = 0;
  for(var i = 0; i < modified.length; i++){
    const letter = modified[i];
    while(letter !== row[totalIndex % row.length]){
      totalIndex = totalIndex + 1;
    }
    while(i+1 <= modified.length && modified[i+1] == letter){
      i+=1;
      totalIndex +=6;
    }
  }
  console.log(totalIndex);
}

function farthest(data){
  const row = ["r", "o", "y", "g", "b", "v"];
  let combined = {};
  for(const letter of data){
    if(!combined[letter])
      combined[letter] = 0;
    combined[letter] += 1;
  }
  console.log(combined);
  
  //solved the rest on paper, will come back and write the rest of the function for it

}
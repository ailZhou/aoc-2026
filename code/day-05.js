window.onload = function () {
  var fileInput = document.getElementById("day05Input");
  var fileDisplayArea = document.getElementById("fileDisplayArea");

  fileInput.addEventListener("change", function (e) {
    var file = fileInput.files[0];
    var textType = /text.*/;

    if (file.type.match(textType)) {
      var reader = new FileReader();

      reader.onload = function (e) {
        const data = parse(reader.result.toString());
        sum(data);
        anyPress(data);
      };
      reader.readAsText(file);
    } else {
      fileDisplayArea.innerText = "File not supported!";
    }
  });
};

function parse(data) {
  return data.split(" ").map((num) => num.replace("[", "").replace("]", ""));
}

function getType(key) {
  if (key.includes("*")) return "MULTI";
  else if (key.includes("/")) {
    return "DIVIDE";
  } else if (key.includes("->")) {
    return "REPLACE";
  } else if (key.includes("oct")) {
    return "OCTAL";
  } else if (key.includes("bksp")) {
    return "BACKSPACE";
  } else return "APPEND";
}

function formatByKey(value, key) {
  const type = getType(key);
  switch (type) {
    case "APPEND":
      return value.toString() == "0" ? key : value.toString() + key;
    case "DIVIDE":
      return Math.floor(parseInt(value) / parseInt(key.replace("/", "")));
    case "MULTI":
      return parseInt(value) * parseInt(key.replace("*", ""));
    case "REPLACE":
      const prevValue = key.split("->")[0];
      const nextValue = key.split("->")[1];
      if (value.toString() == "0") return nextValue;
      return value.replaceAll(prevValue, nextValue);
    case "BACKSPACE":
      const newValue = value.toString().slice(0, -1);
      return !newValue ? "0" : newValue;
    case "OCTAL":
      return parseInt(value).toString(8);
  }
}

function sum(keys) {
  const numbers = ["5", ...keys.filter((key) => key.length === 1)];
  const values = new Set();

  for (const number of numbers) {
    for (const keyI of keys) {
      const value = formatByKey(number, keyI);
      values.add(parseInt(value));
      for (const keyJ of keys) {
        const secondValue = formatByKey(value.toString(), keyJ);
        values.add(parseInt(secondValue));
      }
    }
  }

  const sorted = [...values].sort((a, b) => a - b);
  const total = sorted.reduce((acc, curr) => acc + curr, 0);
  console.log("total", total);
}

function anyPress(keys) {
  const numbers = ["5", ...keys.filter((key) => key.length === 1)];
  const values = new Set();
}
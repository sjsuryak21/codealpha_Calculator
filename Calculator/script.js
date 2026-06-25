const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const history = document.getElementById("history");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "C") {
      display.value = "";
    } else if (btn.textContent === "←") {
      display.value = display.value.slice(0, -1);
    } else if (btn.textContent === "=") {
      try {
        const result = eval(display.value);
        const entry = document.createElement("div");
        entry.textContent = `${display.value} = ${result}`;
        history.prepend(entry);
        display.value = result;
      } catch {
        display.value = "Error";
      }
    } else {
      display.value += btn.textContent;
    }
  });
});

// ✅ Keyboard support with history
document.addEventListener("keydown", (event) => {
  if ((/[0-9+\-*/.]/).test(event.key)) {
    display.value += event.key;
  } else if (event.key === "Enter") {
    try {
      const result = eval(display.value);
      const entry = document.createElement("div");
      entry.textContent = `${display.value} = ${result}`;
      history.prepend(entry);
      display.value = result;
    } catch {
      display.value = "Error";
    }
  } else if (event.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (event.key.toLowerCase() === "c") {
    display.value = "";
  }
});

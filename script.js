const box = document.getElementById("box");
const statusText = document.getElementById("status-text");
const coordsText = document.getElementById("coords-text");

// Click: change background and show message
box.addEventListener("click", () => {
  box.classList.add("clicked");
  statusText.textContent = "Click event fired!";
});

// Double-click: reset styles
box.addEventListener("dblclick", () => {
  box.classList.remove("clicked", "hover", "pressed");
  statusText.textContent = "Double-click: styles reset!";
});

// Mouseover: add hover style
box.addEventListener("mouseover", () => {
  box.classList.add("hover");
  statusText.textContent = "Mouse is over the box.";
});

// Mouseout: remove hover style
box.addEventListener("mouseout", () => {
  box.classList.remove("hover");
  statusText.textContent = "Mouse left the box.";
});

// Mousedown: visual "press"
box.addEventListener("mousedown", () => {
  box.classList.add("pressed");
  statusText.textContent = "Mouse button pressed.";
});

// Mouseup: release press
box.addEventListener("mouseup", () => {
  box.classList.remove("pressed");
  statusText.textContent = "Mouse button released.";
});

// Mousemove: show coordinates
box.addEventListener("mousemove", (event) => {
  const x = event.clientX;
  const y = event.clientY;
  coordsText.textContent = `X: ${x}, Y: ${y}`;
});
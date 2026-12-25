(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-item]"));
  var lightbox = document.getElementById("lightbox");
  if (!items.length || !lightbox) return;

  var image = lightbox.querySelector(".lightbox-image");
  var closeButtons = lightbox.querySelectorAll("[data-lightbox-close]");
  var prevButton = lightbox.querySelector("[data-lightbox-prev]");
  var nextButton = lightbox.querySelector("[data-lightbox-next]");
  var index = 0;
  var lastFocus = null;

  function show(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    var item = items[index];
    image.src = item.getAttribute("data-full");
    image.alt = item.getAttribute("data-alt") || "";
  }

  function open(nextIndex) {
    lastFocus = document.activeElement;
    show(nextIndex);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    image.removeAttribute("src");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  items.forEach(function (item, itemIndex) {
    item.addEventListener("click", function () {
      open(itemIndex);
    });
  });

  closeButtons.forEach(function (button) {
    button.addEventListener("click", close);
  });

  prevButton.addEventListener("click", function () {
    show(index - 1);
  });

  nextButton.addEventListener("click", function () {
    show(index + 1);
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(document.documentElement.dir === "rtl" ? index + 1 : index - 1);
    if (event.key === "ArrowRight") show(document.documentElement.dir === "rtl" ? index - 1 : index + 1);
  });
})();

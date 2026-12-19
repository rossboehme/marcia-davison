/* Enlarged photos. Without this script, each photo simply opens as its own page. */
(function () {
  var links = Array.from(document.querySelectorAll(".photos a"));
  var box = document.querySelector("dialog");
  if (!box || !box.showModal || !links.length) return;
  var img = box.querySelector("img"), text = box.querySelector("p"), at = 0;

  function show(i) {
    at = (i + links.length) % links.length;
    var caption = links[at].parentElement.querySelector("figcaption");
    img.src = links[at].href;
    img.alt = links[at].querySelector("img").alt;
    text.textContent = caption ? caption.textContent : "";
  }
  links.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      box.showModal();
    });
  });
  box.querySelector("[data-prev]").onclick = function () { show(at - 1); };
  box.querySelector("[data-next]").onclick = function () { show(at + 1); };
  box.querySelector("[data-close]").onclick = function () { box.close(); };
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  box.addEventListener("close", function () { links[at].focus(); });
})();

/* Contact form: sends without leaving the page. */
(function () {
  var form = document.querySelector("form");
  if (!form) return;
  var status = form.querySelector("[role=status]"), button = form.querySelector("button");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (form.action.includes("YOUR_FORM_ID")) {
      status.textContent = "This form isn't connected yet. Add your Formspree form ID in index.html.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      var res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = "Message sent. Thank you for writing to the family.";
    } catch (err) {
      status.textContent = "Your message wasn't sent. Check your connection and try again; what you wrote is still here.";
    }
    button.disabled = false;
  });
})();

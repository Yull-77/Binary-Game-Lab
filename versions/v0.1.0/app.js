(() => {
  "use strict";

  const checkButton = document.querySelector("#check-button");
  const feedback = document.querySelector("#test-feedback");
  const viewportStatus = document.querySelector("#viewport-status");
  const canvasStatus = document.querySelector("#canvas-status");

  if (!checkButton || !feedback || !viewportStatus || !canvasStatus) {
    console.error("Binary Game Lab: required interface elements were not found.");
    return;
  }

  checkButton.addEventListener("click", () => {
    feedback.textContent = "Готово: браузер загрузил HTML, CSS и JavaScript.";
    feedback.classList.add("success");
    viewportStatus.classList.add("is-ok");
    viewportStatus.innerHTML = '<span class="status-dot"></span> ИНТЕРФЕЙС OK';
    canvasStatus.textContent = "BROWSER UI RESPONDED";
    checkButton.disabled = true;
    checkButton.textContent = "Проверка пройдена";
  });
})();

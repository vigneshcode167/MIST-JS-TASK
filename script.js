
window.addEventListener("load", () => {
  const allRadios = document.querySelectorAll('input[type="radio"]');
  allRadios.forEach(radio => radio.checked = false);

  const display = document.getElementById("scoreDisplay");
  if (display) display.textContent = "";

  const labels = document.querySelectorAll(".quiz-question label");
  labels.forEach(label => label.classList.remove("bg-green-500","bg-red-500","text-white","p-1","rounded-md","animate-bounce"));

  const welcomeText = document.querySelector('h1');
  if (welcomeText) {
    const text = welcomeText.textContent;
    welcomeText.textContent = '';
    let i = 0;
    const typing = setInterval(() => {
      welcomeText.textContent += text[i];
      i++;
      if (i === text.length) clearInterval(typing);
    }, 100);
  }
});
const correctAnswers = {
  q1: 1,
  q2: 2,
  q3: 1,
  q4: 2,
  q5: 1
};
const submitBtn = document.getElementById("submitBtn");
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    let totalScore = 0;
    const questions = document.querySelectorAll(".quiz-question");

    questions.forEach((question, i) => {
      const qName = "q" + (i + 1);
      const options = question.querySelectorAll(`input[name="${qName}"]`);

      options.forEach((opt, index) => {
        opt.parentElement.classList.remove("bg-green-500", "bg-red-500", "text-white", "p-1", "rounded-md", "animate-bounce");

        if (opt.checked) {
          if (index === correctAnswers[qName]) {
            totalScore++;
            opt.parentElement.classList.add("bg-green-500", "text-white", "p-1", "rounded-md", "animate-bounce");
            setTimeout(() => { opt.parentElement.classList.remove("animate-bounce"); }, 500);
          } else {
            opt.parentElement.classList.add("bg-red-500", "text-white", "p-1", "rounded-md");
          }
        }
      });
      const correctLabel = options[correctAnswers[qName]].parentElement;
      correctLabel.classList.add("bg-green-500", "text-white", "p-1", "rounded-md", "animate-bounce");
      setTimeout(() => { correctLabel.classList.remove("animate-bounce"); }, 500);
    });

    const display = document.getElementById("scoreDisplay");
    display.textContent = `You scored ${totalScore} / 5! 🎉`;
  });
}
const dogImg = document.querySelector('img[alt="dog"]');
if (dogImg) {
  dogImg.addEventListener("click", () => {
    alert("You clicked the dog! 🐶 Cute, right?");
  });
}
const moreBtn = document.querySelector('a[href="more.html"]');
if (moreBtn) {
  moreBtn.addEventListener("click", (e) => {
    alert("Wow! You really want to know more about me 😅");
  });
}

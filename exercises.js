document.getElementById('checkExercises').addEventListener('click', () => {
    const selects = document.querySelectorAll('.exercise-select');
    let score = 0;
    selects.forEach(sel => {
        if (sel.value === sel.dataset.answer) score++;
    });
    const resultBox = document.getElementById('exerciseResult');
    resultBox.style.display = 'block';
    resultBox.className = 'result ok';
    resultBox.textContent = `Σωστές απαντήσεις: ${score} / ${selects.length}`;
});

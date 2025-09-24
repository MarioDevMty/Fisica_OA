document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('evaluationForm');
    const resultsDiv = document.getElementById('results');
    
    // Respuestas correctas para cada pregunta
    const correctAnswers = {
        q1: 'A', // x = 5*cos(0) = 5, y = 5*sin(0) = 0
        q2: 'B', // Fórmula de conversión de grados a radianes
        q3: 'C'  // El ángulo de 270 grados corresponde a 3pi/2 radianes
    };

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        let score = 0;
        const totalQuestions = Object.keys(correctAnswers).length;
        const feedbacks = document.querySelectorAll('.feedback');
        
        feedbacks.forEach(el => {
            el.innerHTML = '';
            el.className = 'feedback';
        });

        resultsDiv.innerHTML = '';
        resultsDiv.style.display = 'none';

        for (const questionId in correctAnswers) {
            const userAnswer = document.querySelector(`input[name="${questionId}"]:checked`);
            const feedbackEl = document.getElementById(`feedback${questionId.slice(1)}`);

            if (userAnswer) {
                if (userAnswer.value === correctAnswers[questionId]) {
                    score++;
                    feedbackEl.textContent = '¡Correcto! ✅';
                    feedbackEl.classList.add('correct');
                } else {
                    feedbackEl.textContent = 'Incorrecto. ❌';
                    feedbackEl.classList.add('incorrect');
                }
            } else {
                feedbackEl.textContent = 'No has respondido esta pregunta. ⚠️';
                feedbackEl.classList.add('warning');
            }
        }
        
        resultsDiv.style.display = 'block';
        resultsDiv.innerHTML = `
            <h3>Resultados:</h3>
            <p>Obtuviste ${score} de ${totalQuestions} preguntas correctas.</p>
        `;
    });
});

function resetForm() {
    const form = document.getElementById('evaluationForm');
    const resultsDiv = document.getElementById('results');
    const feedbacks = document.querySelectorAll('.feedback');

    form.reset();
    feedbacks.forEach(el => {
        el.innerHTML = '';
        el.className = 'feedback';
    });
    resultsDiv.innerHTML = '';
    resultsDiv.style.display = 'none';
}
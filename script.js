document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('flamesForm');
    const resultContainer = document.getElementById('resultContainer');
    const resultText = document.getElementById('resultText');
    const resultDescription = document.getElementById('resultDescription');
    const resetBtn = document.getElementById('resetBtn');
    const letters = document.querySelectorAll('.letter');

    // FLAMES meaning map
    const flamesMap = {
        'F': { title: 'Friends', desc: 'A beautiful bond of friendship awaits you two!', class: 'theme-f' },
        'L': { title: 'Love', desc: 'True love is in the air. A romantic future together!', class: 'theme-l' },
        'A': { title: 'Affection', desc: 'There is a deep fondness and affection between you.', class: 'theme-a' },
        'M': { title: 'Marriage', desc: 'Wedding bells are ringing! A lifelong commitment.', class: 'theme-m' },
        'E': { title: 'Enemy', desc: 'Frenemies or foes? Proceed with caution!', class: 'theme-e' },
        'S': { title: 'Siblings', desc: 'A protective, sibling-like bond connects you.', class: 'theme-s' }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name1 = document.getElementById('name1').value.trim();
        const name2 = document.getElementById('name2').value.trim();

        if (name1 && name2) {
            calculateFlames(name1, name2);
        }
    });

    resetBtn.addEventListener('click', () => {
        // Reset Form
        form.reset();
        form.style.display = 'block';
        
        // Hide Result
        resultContainer.classList.remove('show');
        setTimeout(() => {
            resultContainer.classList.add('hidden');
            resetVales();
        }, 500);
    });

    function resetVales() {
        resultText.innerText = '';
        resultDescription.innerText = '';
        
        // Reset classes
        document.body.className = '';
        
        letters.forEach(l => {
            l.className = 'letter';
            l.style.opacity = '1';
        });
        resetBtn.classList.add('hidden');
    }

    function calculateFlames(n1, n2) {
        // Clean names: lowercase and remove spaces
        let str1 = n1.toLowerCase().replace(/[^a-z]/g, '');
        let str2 = n2.toLowerCase().replace(/[^a-z]/g, '');

        // Find common characters and remove them
        for (let i = 0; i < str1.length; i++) {
            for (let j = 0; j < str2.length; j++) {
                if (str1[i] === str2[j]) {
                    str1 = str1.substring(0, i) + str1.substring(i + 1);
                    str2 = str2.substring(0, j) + str2.substring(j + 1);
                    i--; // Re-check the current index since string shifted
                    break;
                }
            }
        }

        const remainingCount = str1.length + str2.length;

        // If count is 0, they are the same name or perfectly matched letters (edge case)
        if (remainingCount === 0) {
            showResult('F'); // Default to friends for identical names
            return;
        }

        let flames = ['F', 'L', 'A', 'M', 'E', 'S'];
        
        // FLAMES Algorithm
        let index = 0;
        while (flames.length > 1) {
            index = (index + remainingCount - 1) % flames.length;
            flames.splice(index, 1);
        }

        const resultLetter = flames[0];
        
        animateResult(resultLetter);
    }

    function animateResult(finalLetter) {
        // Hide form, show result container
        form.style.display = 'none';
        resultContainer.classList.remove('hidden');
        
        // Trigger reflow
        void resultContainer.offsetWidth;
        
        resultContainer.classList.add('show');
        resetBtn.classList.add('hidden');
        resultText.innerText = 'CALCULATING...';
        resultDescription.innerText = 'Consulting the stars...';

        // Animation sequence
        let delay = 0;
        
        // Emulate crossing out letters
        const unselectedLetters = Array.from(letters).filter(l => l.dataset.letter !== finalLetter);
        
        unselectedLetters.forEach((letter, i) => {
            setTimeout(() => {
                letter.style.opacity = '0.3';
                letter.style.transform = 'scale(0.8)';
            }, 1000 + (i * 300));
            delay = 1000 + (i * 300);
        });

        // Highlight final letter
        setTimeout(() => {
            const finalNode = Array.from(letters).find(l => l.dataset.letter === finalLetter);
            finalNode.classList.add('active');
            
            showResult(finalLetter);
        }, delay + 500);
    }

    function showResult(letter) {
        const result = flamesMap[letter];
        
        // Add theme class to body for color updates
        document.body.className = result.class;
        
        resultText.innerText = result.title;
        resultDescription.innerText = result.desc;
        
        // Fade in reset button
        setTimeout(() => {
            resetBtn.classList.remove('hidden');
        }, 800);
    }
});

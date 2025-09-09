

const buttons = document.querySelectorAll('.list button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        document.querySelector('.list button.clicked')?.classList.remove('clicked');
        
        // Add active class to clicked button
        button.classList.add('clicked');
    });
});
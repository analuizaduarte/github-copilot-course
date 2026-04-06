function getAllLabels() {
    const labels = document.getElementsByTagName('label');
    const labelArray = Array.from(labels);
    return labelArray.map(label => label.textContent);
}

window.onload = function() {
    const form = document.getElementById('myForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission          
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        // Simple validation
        if (name === '' || email === '') {
            alert('Please fill in all fields.');
            return;
        }
        // Display the submitted data
        alert(`Name: ${name}\nEmail: ${email}`);
        // Optionally, you can reset the form after submission
        form.reset();
    }
    );
};

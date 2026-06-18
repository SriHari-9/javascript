


const validateForm = (event) => {
    event.preventDefault();
    
    let username = event.target.username
    let password = event.target.password
    let error = document.getElementById('error');
    
    if(username.value !== '' && password.value !== '') {
        error.innerHTML = 'Form submitted successfully!';
        username.style.borderColor = '';
        password.style.borderColor = '';
    }
    if (username.value !== '') {
        
        username.style.borderColor = '';

    }
    if (password.value !== '') {
        password.style.borderColor = '';
    }

    if (username.value === '' && password.value === '') {
        error.innerHTML = 'Please enter both username and password.';
        username.style.borderColor = 'red';
        password.style.borderColor = 'red';
    } else if (username.value === '') {
        error.innerHTML = 'Please enter your username.';
        username.style.borderColor = 'red';
    } else if (password.value === '') {
        error.innerHTML = 'Please enter your password.';
        password.style.borderColor = 'red';
    } 

}
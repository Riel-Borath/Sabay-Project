const searchIcon = document.querySelector('.fa-magnifying-glass').closest('.search');
const userIcon = document.querySelector('.fa-user').closest('.profile');
const searchOverlay = document.getElementById('searchOverlay');
const signinOverlay = document.getElementById('signinOverlay');
const searchInput = document.getElementById('searchInput');
const signinForm = document.getElementById('signinForm');

if (searchIcon) {
    searchIcon.addEventListener('click', function(e) {
        e.preventDefault();
        searchOverlay.style.display = 'flex';
        setTimeout(() => {
            searchInput.focus();
        }, 300);
    });
}

if (userIcon) {
    userIcon.addEventListener('click', function(e) {
        e.preventDefault();
        signinOverlay.style.display = 'flex';
    });
}

function closeSearchPopup() {
    searchOverlay.style.display = 'none';
    searchInput.value = '';
}

function closeSigninPopup() {
    signinOverlay.style.display = 'none';
    signinForm.reset();
}

searchOverlay.addEventListener('click', function(e) {
    if (e.target === searchOverlay) {
        closeSearchPopup();
    }
});

signinOverlay.addEventListener('click', function(e) {
    if (e.target === signinOverlay) {
        closeSigninPopup();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (searchOverlay.style.display === 'flex') {
            closeSearchPopup();
        }
        if (signinOverlay.style.display === 'flex') {
            closeSigninPopup();
        }
    }
});


signinForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Here you would normally send the data to your server
    console.log('Sign in attempt:', { email, password });
    
    alert('ការចូលគណនីត្រូវបានដាក់ស្នើ! នេះគ្រាន់តែជាការបង្ហាញប៉ុណ្ណោះ។');
    
    closeSigninPopup();
});

searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            console.log('Searching for:', searchTerm);
            // Here you would normally redirect to search results page
            alert('កំពុងស្វែងរក: ' + searchTerm + '\nនេះគ្រាន់តែជាការបង្ហាញប៉ុណ្ណោះ។');
        }
    }
});


document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function() {
        searchInput.value = this.textContent;
        searchInput.focus();
    });
});

function showSignup() {
    alert('ទំព័រចុះឈ្មោះត្រូវបានបង្ហាញ! នេះគ្រាន់តែជាការបង្ហាញប៉ុណ្ណោះ។');
    closeSigninPopup();
}


document.querySelectorAll('.social-btn').forEach(button => {
    button.addEventListener('click', function() {
        const platform = this.classList.contains('facebook') ? 'Facebook' : 'Google';
        alert('ការចូលជាមួយ ' + platform + ' ត្រូវបានដាក់ស្នើ! នេះគ្រាន់តែជាការបង្ហាញប៉ុណ្ណោះ។');
    });
});
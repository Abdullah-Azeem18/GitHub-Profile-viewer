const searchBtn = document.getElementById('searchBtn');
const usernameInput = document.getElementById('usernameInput');

searchBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim(); // use trim() to remove start or end space in username
  if (username === '') {
    alert('Please enter a username');
    return;
  }

  // Save username to localStorage
  localStorage.setItem('githubUsername', username);

  // Redirect to profile page
  window.location.href = 'profile.html';
});

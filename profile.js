const profileCard = document.getElementById('profileCard');
const username = localStorage.getItem('githubUsername');

async function loadProfile() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error('User not found');

    const user = await response.json();

    profileCard.innerHTML = `
      <img src="${user.avatar_url}" alt="${user.login}" />
      <h2>${user.name || user.login}</h2>
      <p>${user.bio || 'No bio available'}</p>
      <p><strong>Followers:</strong> ${user.followers}</p>
      <p><strong>Following:</strong> ${user.following}</p>
      <p><strong>Public Repos:</strong> ${user.public_repos}</p>
      <a href="${user.html_url}" target="_blank">Visit GitHub Profile</a>
    `;
  } catch (error) {
    profileCard.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

loadProfile();


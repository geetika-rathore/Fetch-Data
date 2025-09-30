// Add EventListener to get the value
document.getElementById('get-id').addEventListener('click', fetchUserData);

// Function to fetch user
function fetchUserData() {
    // Get the user ID from the input
    const userId = document.getElementById('user-id').value;
    // Get error and information display container
    const errorDiv = document.getElementById('error-message');
    const infoDiv = document.getElementById('user-info');

    // Clear Message
    errorDiv.textContent = '';
    infoDiv.innerHTML = '';

    // Validate Input Value
    if (!userId || isNaN(userId) || userId <= 0 || !Number.isInteger(Number(userId))) {
        // If Fails
        errorDiv.textContent = 'Please enter a positive integer ID.';
        return;
    }

    //API URL
    const apiUrl = `https://reqres.in/api/users/${userId}`;
    const headers = new Headers();
    headers.append('x-api-key','reqres-free-v1');
    // Fetch user data (fetch is return promise so it is not blocking the main thread)
    fetch(apiUrl,{headers:headers})
        .then(response => {
            // checking the response
            if (!response.ok) {
                throw new Error('User not found');
            }
            return response.json();
        })
        .then(data => {
            // Receiving Data
            const user = data.data;
            // Display Information
            infoDiv.innerHTML = `
                        <img src="${user.avatar}" alt="${user.first_name} ${user.last_name}'s avatar">
                        <p><strong>ID:</strong> ${user.id}</p>
                        <p><strong>Name:</strong> ${user.first_name} ${user.last_name}</p>
                        <p><strong>Email:</strong> ${user.email}</p>
                    `;
        })
        .catch(error => {
            // Handle and display any errors that occur during fetch
            errorDiv.textContent = error.message || 'An error occurred while fetching user info.';
        });
}

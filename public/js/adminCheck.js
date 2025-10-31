document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    
    if (!token) {
        alert('Please log in to access this page');
        window.location.href = 'login.html';
        return;
    }
    
    // Check if user is admin
    const callback = (responseStatus, responseData) => {
        if (responseStatus === 200) {
            if (!responseData.is_admin) {
                alert('Access denied. This page is only available to administrators.');
                window.location.href = 'index.html';
                return;
            }
        } else {
            alert('Unable to verify admin status. Access denied.');
            window.location.href = 'index.html';
        }
    };
    fetchMethod(currentUrl + "/api/profile", callback, "GET", null, token);
});
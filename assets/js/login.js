$(document).ready(function () {
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();

        if (!this.checkValidity()) {
            e.stopPropagation();
            $(this).addClass('was-validated');
            return;
        }

        const data = {
            username: $('#username').val().trim(),
            password: $('#password').val()
        };

        $.ajax({
            url: 'assets/php/login.php',
            type: 'POST',
            dataType: 'json',
            data: data,
            success: function (response) {
                if (response.success) {
                    
                    localStorage.setItem('username', data.username);
                    window.location.href = 'profile.html';
                } else {
                    $('#message').html('<div class="alert alert-danger">' + response.message + '</div>');
                }
            },
            error: function () {
                $('#message').html('<div class="alert alert-danger">Server error. Please try again later.</div>');
            }
        });
    });
});
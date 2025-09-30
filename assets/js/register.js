$(document).ready(function () {
    
    $('#registerForm').on('submit', function (e) {
        e.preventDefault();

        
        if (!this.checkValidity()) {
            e.stopPropagation();
            $(this).addClass('was-validated');
            return;
        }

        const data = {
            username: $('#username').val().trim(),
            password: $('#password').val(),
            age: $('#age').val(),
            dob: $('#dob').val(),
            contact: $('#contact').val().trim()
        };

        $.ajax({
            url: 'assets/php/register.php',
            type: 'POST',
            dataType: 'json',
            data: data,
            success: function (response) {
                if (response.success) {
                    $('#message').html('<div class="alert alert-success">' + response.message + '</div>');
                    $('#registerForm')[0].reset();
                    $('#registerForm').removeClass('was-validated');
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
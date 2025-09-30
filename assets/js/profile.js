$(document).ready(function () {
    const username = localStorage.getItem('username');
    if (!username) {
        window.location.href = 'login.html';
        return;
    }

    
    function loadProfile() {
        $.ajax({
            url: 'assets/php/profile.php',
            type: 'POST',
            dataType: 'json',
            data: { username: username, action: 'get' },
            success: function (response) {
                if (response.success) {
                    const user = response.data;
                    let detailsHtml = `<p><strong>Username:</strong> ${username}</p>`;
                    detailsHtml += `<p><strong>Age:</strong> ${user.age || ''}</p>`;
                    detailsHtml += `<p><strong>Date of Birth:</strong> ${user.dob || ''}</p>`;
                    detailsHtml += `<p><strong>Contact:</strong> ${user.contact || ''}</p>`;
                    $('#profileDetails').html(detailsHtml);

                    
                    $('#age').val(user.age || '');
                    $('#dob').val(user.dob || '');
                    $('#contact').val(user.contact || '');
                } else {
                    $('#message').html('<div class="alert alert-danger">' + response.message + '</div>');
                }
            },
            error: function () {
                $('#message').html('<div class="alert alert-danger">Server error. Please try again later.</div>');
            }
        });
    }

    loadProfile();

    
    $('#profileForm').on('submit', function (e) {
        e.preventDefault();

        if (!this.checkValidity()) {
            e.stopPropagation();
            $(this).addClass('was-validated');
            return;
        }

        const data = {
            username: username,
            age: $('#age').val(),
            dob: $('#dob').val(),
            contact: $('#contact').val().trim(),
            action: 'update'
        };

        $.ajax({
            url: 'assets/php/profile.php',
            type: 'POST',
            dataType: 'json',
            data: data,
            success: function (response) {
                if (response.success) {
                    $('#message').html('<div class="alert alert-success">' + response.message + '</div>');
                    loadProfile();
                } else {
                    $('#message').html('<div class="alert alert-danger">' + response.message + '</div>');
                }
            },
            error: function () {
                $('#message').html('<div class="alert alert-danger">Server error. Please try again later.</div>');
            }
        });
    });

    
    $('#logoutBtn').on('click', function () {
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    });
});$(document).ready(function () {
    const username = localStorage.getItem('username');
    if (!username) {
        window.location.href = 'login.html';
        return;
    }

   
    function loadProfile() {
        $.ajax({
            url: 'assets/php/profile.php',
            type: 'POST',
            dataType: 'json',
            data: { username: username, action: 'get' },
            success: function (response) {
                if (response.success) {
                    const user = response.data;
                    let detailsHtml = `<p><strong>Username:</strong> ${username}</p>`;
                    detailsHtml += `<p><strong>Age:</strong> ${user.age || ''}</p>`;
                    detailsHtml += `<p><strong>Date of Birth:</strong> ${user.dob || ''}</p>`;
                    detailsHtml += `<p><strong>Contact:</strong> ${user.contact || ''}</p>`;
                    $('#profileDetails').html(detailsHtml);

                   
                    $('#age').val(user.age || '');
                    $('#dob').val(user.dob || '');
                    $('#contact').val(user.contact || '');
                } else {
                    $('#message').html('<div class="alert alert-danger">' + response.message + '</div>');
                }
            },
            error: function () {
                $('#message').html('<div class="alert alert-danger">Server error. Please try again later.</div>');
            }
        });
    }

    loadProfile();

    
    $('#profileForm').on('submit', function (e) {
        e.preventDefault();

        if (!this.checkValidity()) {
            e.stopPropagation();
            $(this).addClass('was-validated');
            return;
        }

        const data = {
            username: username,
            age: $('#age').val(),
            dob: $('#dob').val(),
            contact: $('#contact').val().trim(),
            action: 'update'
        };

        $.ajax({
            url: 'assets/php/profile.php',
            type: 'POST',
            dataType: 'json',
            data: data,
            success: function (response) {
                if (response.success) {
                    $('#message').html('<div class="alert alert-success">' + response.message + '</div>');
                    loadProfile();
                } else {
                    $('#message').html('<div class="alert alert-danger">' + response.message + '</div>');
                }
            },
            error: function () {
                $('#message').html('<div class="alert alert-danger">Server error. Please try again later.</div>');
            }
        });
    });

    
    $('#logoutBtn').on('click', function () {
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    });
});
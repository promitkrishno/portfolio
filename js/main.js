$(document).ready(function () {
  // 1. Mobile Navigation Toggle
  $("#menuToggle").on("click", function () {
    $("#navLinks").toggleClass("open");
  });

  // 2. AJAX: Fetch Live GitHub Stats on Home Page
  if ($("#githubStats").length) {
    $.ajax({
      url: "https://api.github.com/users/promitkrishno",
      method: "GET",
      dataType: "json",
      success: function (data) {
        const html = `
          <div class="stat-box">
            <strong>${data.public_repos}</strong>
            <span>Public Repositories</span>
          </div>
          <div class="stat-box">
            <strong>${data.followers}</strong>
            <span>GitHub Followers</span>
          </div>
          <div class="stat-box">
            <strong>${data.following}</strong>
            <span>Following</span>
          </div>
        `;
        $("#githubStats").html(html);
      },
      error: function () {
        $("#githubStats").html(
          '<p>Visit <a href="https://github.com/promitkrishno" target="_blank" rel="noopener">github.com/promitkrishno</a> to view my repositories.</p>'
        );
      }
    });
  }

  // 3. jQuery Project Category Filter on Projects Page
  $(".filter-btn").on("click", function () {
    const category = $(this).data("filter");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".project-card").fadeIn(200);
    } else {
      $(".project-card").hide();
      $(`.project-card[data-category="${category}"]`).fadeIn(200);
    }
  });

  // 4. Contact Form Validation & Interactive Feedback
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const purpose = $('input[name="purpose"]:checked').val();
    const roleArea = $("#roleArea").val();
    const message = $("#message").val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const $feedback = $("#formFeedback");
    $feedback.removeClass("error success");

    if (name.length < 2) {
      $feedback.addClass("error").text("Please enter your full name.");
      return;
    }

    if (!emailPattern.test(email)) {
      $feedback.addClass("error").text("Please enter a valid email address.");
      return;
    }

    if (message.length < 10) {
      $feedback.addClass("error").text("Please write a message of at least 10 characters.");
      return;
    }

    $feedback
      .addClass("success")
      .text(`Thank you, ${name}! Your ${purpose} inquiry regarding ${roleArea} has been validated and recorded.`);

    this.reset();
  });
});
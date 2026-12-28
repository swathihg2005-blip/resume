$(function () {
  // Highlight the current page in the navigation bar
  const page = location.pathname.split('/').pop() || 'index.html';
  $('nav a[href="' + page + '"]').addClass('active');

  // Show or hide project details
  $('.detail').hide();
  $('.toggle').on('click', function () {
    $(this).next('.detail').slideToggle();
  });

  // Validate the contact form (demo only, nothing is sent)
  $('#contact').on('submit', function (e) {
    e.preventDefault();
    const name = $.trim($('#name').val());
    $('#status').text(name ? 'Thank you, ' + name + '. Your message is validated.' : 'Please enter your name.');
  });
});

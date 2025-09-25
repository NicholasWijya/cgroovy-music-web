$(document).ready(function() {
  let currentIndex = 0;
  const totalSlides = $('.slide').length;

  function goToSlide(index) {
    $('.slider-wrapper').css('transform', 'translateX(' + (-index * 100) + '%)');
    currentIndex = index;
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    goToSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    goToSlide(currentIndex);
  }

  $('.arrow.right').click(nextSlide);
  $('.arrow.left').click(prevSlide);

  setInterval(nextSlide, 4000);
});
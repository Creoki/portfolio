window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  const scrollPosition = window.scrollY;
  const headerHeight = 100; 
  const threshold = 550; 

  if (scrollPosition > threshold) {
    header.classList.add('header-scrolled');
  } else {
    header.classList.remove('header-scrolled');
  };

// ヘッダーの高さ分だけ、ページのトップに余白を設定
  document.main_wrapper.style.paddingTop = headerHeight + 'px';
});
// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Simple gallery slider (can be enhanced with a carousel lib)
const gallerySlider = document.querySelector('.gallery-slider');
if (gallerySlider) {
  let idx = 0;
  const items = gallerySlider.querySelectorAll('.gallery-item');
  function showItem(i) {
    items.forEach((item, j) => item.style.display = (i === j) ? 'block' : 'none');
  }
  if (items.length > 0) {
    showItem(0);
    setInterval(() => {
      idx = (idx + 1) % items.length;
      showItem(idx);
    }, 4000);
  }
}

// Example: Expert form validation
document.querySelectorAll('.expert-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Please fill all required fields correctly.');
    }
  });
});

// Newsletter form
document.querySelectorAll('.newsletter-signup form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

// about us

// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Tabs switching
document.querySelectorAll('.tabs li a').forEach(function(tab){
  tab.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelectorAll('.tabs li').forEach(li => li.classList.remove('active'));
    tab.parentElement.classList.add('active');
    let id = tab.getAttribute('href');
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    let el = document.querySelector(id);
    if(el) el.classList.add('active');
  });
});

// Newsletter form
document.querySelectorAll('.newsletter form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

// color catalogue

// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Example: Filter click (expand for mobile, demo only)
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector('.filters').classList.toggle('mobile-active');
  });
});

// Example: Expert form validation
document.querySelectorAll('.expert-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Please fill all required fields correctly.');
    }
  });
});

// Newsletter form
document.querySelectorAll('.newsletter form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

// home

// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Carousel simple swipe or auto scrolling (for demo purposes)
const carousel = document.querySelector('.carousel');
let scrollPos = 0;
setInterval(() => {
  if(carousel && carousel.scrollWidth > carousel.clientWidth){
    scrollPos += 310;
    if(scrollPos > carousel.scrollWidth - carousel.clientWidth) scrollPos = 0;
    carousel.scrollTo({left: scrollPos, behavior: 'smooth'});
  }
}, 4000);

// Expert form validation
document.querySelectorAll('.expert-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Please fill all required fields correctly.');
    }
  });
});

// Newsletter form
document.querySelectorAll('.newsletter form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

// ideas gallery

// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Expert form validation
document.querySelectorAll('.expert-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Please fill all required fields correctly.');
    }
  });
});

// Newsletter form
document.querySelectorAll('.newsletter form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

// painting services

// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Expert form validation
document.querySelectorAll('.expert-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Please fill all required fields correctly.');
    }
  });
});

// Newsletter form
document.querySelectorAll('.newsletter form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

// FAQs accordion
document.querySelectorAll('.faq-question').forEach(function(q){
  q.addEventListener('click', function(){
    q.parentElement.classList.toggle('active');
  });
});

// product listing

// Dropdown navigation
document.querySelectorAll('.has-child').forEach(function(parent){
  parent.addEventListener('mouseenter', function(){
    parent.classList.add('open');
  });
  parent.addEventListener('mouseleave', function(){
    parent.classList.remove('open');
  });
});

// Expert form validation
document.querySelectorAll('.expert-form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Please fill all required fields correctly.');
    }
  });
});

// Newsletter form
document.querySelectorAll('.newsletter form').forEach(form => {
  form.addEventListener('submit', function(e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      alert('Enter a valid email to subscribe.');
    }
  });
});

function toggleDropdown(e, el) {
  e.preventDefault();
  // Close all other dropdowns
  document.querySelectorAll('.has-child.dropdown-menu').forEach(function(item) {
    if (item !== el.parentElement) {
      item.classList.remove('open');
      item.querySelector('a[aria-expanded]').setAttribute('aria-expanded', 'false');
    }
  });
  // Toggle current
  const parent = el.parentElement;
  const expanded = parent.classList.toggle('open');
  el.setAttribute('aria-expanded', expanded ? 'true' : 'false');
}

// Keyboard accessibility
document.querySelectorAll('.has-child.dropdown-menu > a').forEach(function(anchor) {
  anchor.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      toggleDropdown(e, anchor);
      // Focus first dropdown item
      const firstItem = anchor.parentElement.querySelector('.dropdown a');
      if (firstItem) firstItem.focus();
    }
    // Esc to close
    if (e.key === 'Escape') {
      anchor.parentElement.classList.remove('open');
      anchor.setAttribute('aria-expanded', 'false');
      anchor.focus();
    }
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  document.querySelectorAll('.has-child.dropdown-menu.open').forEach(function(item) {
    if (!item.contains(e.target)) {
      item.classList.remove('open');
      item.querySelector('a[aria-expanded]').setAttribute('aria-expanded', 'false');
    }
  });
});
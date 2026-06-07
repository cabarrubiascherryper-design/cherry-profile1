// Navbar scroll
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
  if (window.scrollY > 40) { navbar.classList.add('scrolled'); }
  else { navbar.classList.remove('scrolled'); }
}, { passive: true });

// Mobile menu
var toggle = document.getElementById('navToggle');
var mobileMenu = document.getElementById('mobileMenu');
toggle.addEventListener('click', function() {
  toggle.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(function(link) {
  link.addEventListener('click', function() {
    toggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Intersection Observer — reveal animations
var revealEls = document.querySelectorAll('.reveal');
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(function(el) { observer.observe(el); });

// Skill bar animation on scroll
var barObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      var fills = entry.target.querySelectorAll('.skill-bar-fill');
      fills.forEach(function(fill) {
        fill.style.width = fill.getAttribute('data-width') + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-card').forEach(function(card) { barObserver.observe(card); });

// Contact form
var sendBtn = document.getElementById('sendBtn');
var toast = document.getElementById('toast');

sendBtn.addEventListener('click', function() {
  var name = document.getElementById('fname').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    showToast('Please fill in all fields first!');
    return;
  }
  sendBtn.disabled = true;
  sendBtn.textContent = 'Sending...';
  setTimeout(function() {
    sendBtn.disabled = false;
    sendBtn.innerHTML = 'Send Message <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    document.getElementById('fname').value = '';
    document.getElementById('lname').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
    showToast('Message sent! I will be in touch soon.');
  }, 1400);
});

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 3500);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Orb parallax
window.addEventListener('scroll', function() {
  var y = window.scrollY;
  var orbs = document.querySelectorAll('.orb');
  if (orbs[0]) { orbs[0].style.transform = 'translateY(' + (y * 0.08) + 'px)'; }
  if (orbs[1]) { orbs[1].style.transform = 'translateY(' + (-y * 0.06) + 'px)'; }
  if (orbs[2]) { orbs[2].style.transform = 'translateY(' + (y * 0.04) + 'px)'; }
}, { passive: true });

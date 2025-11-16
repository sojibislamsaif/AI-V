'use strict';
(function ($) {
  // ==========================================
  //      Start Document Ready function
  // ==========================================
  $(document).ready(function () {

    // ============== Header Hide Click On Body Js Start ========
    $(".header-button").on("click", function () {
      $(".body-overlay").toggleClass("show");
    });
    $(".body-overlay").on("click", function () {
      $(".header-button").trigger("click");
      $(this).removeClass("show");
    });
    // =============== Header Hide Click On Body Js End =========
    // //============================ Scroll To Top Icon Js Start =========
    var btn = $('.scroll-top');

    $(window).on('scroll', function () {
      if ($(window).scrollTop() > 300) {
        btn.addClass('show');
      } else {
        btn.removeClass('show');
      }
    });

    btn.on('click', function (e) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: 0
      }, '300');
    });
    // //============================ Scroll To Top Icon Js End =========

      // ================== Sidebar Menu Js Start ===============
    // Sidebar Dropdown Menu Start
    $(".has-dropdown > a").click(function() {
      $(".sidebar-submenu").slideUp(200);
      if (
        $(this)
          .parent()
          .hasClass("active")
      ) {
        $(".has-dropdown").removeClass("active");
        $(this)
          .parent()
          .removeClass("active");
      } else {
        $(".has-dropdown").removeClass("active");
        $(this)
          .next(".sidebar-submenu")
          .slideDown(200);
        $(this)
          .parent()
          .addClass("active");
      }
    });
    // Sidebar Dropdown Menu End
  // Sidebar Icon & Overlay js 
    $(".dashboard-body__bar-icon").on("click", function() {
      $(".sidebar-menu").addClass('show-sidebar'); 
      $(".sidebar-overlay").addClass('show'); 
    });
    $(".sidebar-menu__close, .sidebar-overlay").on("click", function() {
      $(".sidebar-menu").removeClass('show-sidebar'); 
      $(".sidebar-overlay").removeClass('show'); 
    });
    // Sidebar Icon & Overlay js 
  // ===================== Sidebar Menu Js End =================

  // ==================== Dashboard User Profile Dropdown Start ==================
    $('.user-info__button').on('click', function(event) {
      event.stopPropagation(); // Prevent the click event from propagating to the body
      $('.user-info-dropdown').toggleClass('show'); 
    }); 

    $('.user-info-dropdown__link').on('click', function (event) {
      event.stopPropagation(); // Prevent the click event from propagating to the body
      $('.user-info-dropdown').addClass('show')
    }); 

    $('body').on('click', function() {
      $('.user-info-dropdown').removeClass('show'); 
    })
  // ==================== Dashboard User Profile Dropdown End ==================

  // ==================== Custom Sidebar Dropdown Menu Js Start ==================
  $('.has-submenu').on('click', function(event) {
    event.preventDefault(); // Prevent the default anchor link behavior

    // Check if this submenu is currently visible
    var isOpen = $(this).find('.sidebar-submenu').is(':visible');

    // Hide all submenus initially
    $('.sidebar-submenu').slideUp();

    // Remove the "active" class from all li elements
    $('.sidebar-menu__item').removeClass('active');

    // If this submenu was not open, toggle its visibility and add the "active" class to the clicked li
    if (!isOpen) {
        $(this).find('.sidebar-submenu').slideToggle(500);
        $(this).addClass('active');
    }
  });
  // ==================== Custom Sidebar Dropdown Menu Js End ==================

        // ========================= Odometer Counter Up Js End ==========
    $(".counterup-item").each(function () {
      $(this).isInViewport(function (status) {
        if (status === "entered") {
          for (
            var i = 0;
            i < document.querySelectorAll(".odometer").length;
            i++
          ) {
            var el = document.querySelectorAll(".odometer")[i];
            el.innerHTML = el.getAttribute("data-odometer-final");
          }
        }
      });
    });
    // ========================= Odometer Up Counter Js End =====================

    /*==================== custom dropdown select js ====================*/
    $('.custom--dropdown > .custom--dropdown__selected').on('click', function () {
      $(this).parent().toggleClass('open');
    });
    $('.custom--dropdown > .dropdown-list > .dropdown-list__item').on('click', function () {
      $('.custom--dropdown > .dropdown-list > .dropdown-list__item').removeClass('selected');
      $(this).addClass('selected').parent().parent().removeClass('open').children('.custom--dropdown__selected').html($(this).html());
    });
    $(document).on('keyup', function (evt) {
      if ((evt.keyCode || evt.which) === 27) {
        $('.custom--dropdown').removeClass('open');
      }
    });
    $(document).on('click', function (evt) {
      if ($(evt.target).closest(".custom--dropdown > .custom--dropdown__selected").length === 0) {
        $('.custom--dropdown').removeClass('open');
      }
    });

    /*=============== custom dropdown select js end =================*/

    // ========================== Add Attribute For Bg Image Js Start =====================
    $('.bg-img').css('background-image', function () {
      var bg = 'url(' + $(this).data('background-image') + ')';
      return bg;
    });
    // ========================== Add Attribute For Bg Image Js End =====================


    // ========================== Testimonial Js Start =====================
    var testimonialSwiper = new Swiper(".testimonial__slider", {
      spaceBetween: 24,
      grabCursor: true,
      loop: true,
      centeredSlides: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        575: {
          slidesPerView: 2,
        },
        1200: {
          slidesPerView: 3,
        }
      }
    });
    // ========================== Testimonial Js End =====================


    // ========================== Hero Js Start =====================
    var heroSwiper = new Swiper(".hero__slider", {
      slidesPerView: 3,
      grabCursor: true,
      spaceBetween: 10,
      loop: true,
      speed: 4000,
      autoplay: {
        delay: 1000,
        disableOnInteraction: false,
      },
      breakpoints: {
        767: {
          slidesPerView: 2,
        },
        1200: {
          slidesPerView: 3,
        }
      }
    });
    // ========================== Hero Js End =====================


    // // ========================= Header Sticky Js Start ==============
    $(window).on("scroll", function () {
      if ($(window).scrollTop() >= 100) {
        $(".header").addClass("fixed-header");
      } else {
        $(".header").removeClass("fixed-header");
      }
    });
    // // ========================= Header Sticky Js End===================

    // ================== Password Show Hide Js Start ==========
    $('.toggle-password').on('click', function () {
      $(this).toggleClass('fa-eye');
      var input = $($(this).attr('id'));
      if (input.attr('type') == 'password') {
        input.attr('type', 'text');
      } else {
        input.attr('type', 'password');
      }
    });
    // =============== Password Show Hide Js End =================
    // ========================= Select2 Js Start ==============
    (function () {
      $('.select2').each((index, select) => {
        $(select).wrap('<div class="select2-wrapper"></div>').select2({
          dropdownParent: $(select).closest('.select2-wrapper')
        });
      });
    })()
    // ========================= Select2 Js End ==============

    // ========================== Brand Js Start =====================
    const brandSwiper = new Swiper('.brand__slider', {
      loop: true,
      slidesPerView: 'auto',
      centeredSlides: true,
      allowTouchMove: false,
      speed: 5000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
      },
    });
    // ========================== Brand Js End =====================

  });
  // ==========================================
  //      End Document Ready function
  // ==========================================

  // ========================= Preloader Js Start =====================
  $(window).on('load', function () {
    $('.preloader').fadeOut();
  });
  // ========================= Preloader Js End=====================
})(jQuery);

// ========================== Hero Type Js Start =====================
function typeText(element, text, speed = 10, callback) {
  let i = 0;
  element.innerHTML = '';

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      element.classList.add('blinking-cursor');
      if (callback) callback();
    }
  }
  type();
}

document.addEventListener("DOMContentLoaded", function () {
  const parent = document.querySelector(".hero__generate");
  let elements = Array.from(document.querySelectorAll(".hero__generate__single"));
  elements.forEach(el => el.remove());

  let index = 0;

  function startTyping() {
    if (index < elements.length) {
      const element = elements[index].cloneNode(true);
      element.style.display = 'flex';
      parent.appendChild(element);

      const textElement = element.querySelector("p");
      const text = textElement.textContent;
      textElement.textContent = '';

      typeText(textElement, text, 10, () => {
        if (parent.children.length > 3) {
          parent.removeChild(parent.firstElementChild);
        }
        index = (index + 1) % elements.length;
        startTyping();
      });
    }
  }
  startTyping();
});

// ========================== Hero Type Js End =====================


// ========================== Hero Input Type Js Start =====================
if ($('.hero__input').length > 0) {
  const placeholderTexts = [
    "Search your dream home...",
    "Find the best apartment...",
    "Explore new properties...",
    "Start your home journey..."
  ];
  let index = 0;
  const searchInput = document.querySelector(".hero__input");

  function typePlaceholder(text, i = 0) {
    if (i < text.length) {
      searchInput.setAttribute("placeholder", text.substring(0, i + 1));
      setTimeout(() => typePlaceholder(text, i + 1), 100);
    } else {
      setTimeout(() => erasePlaceholder(text), 2000);
    }
  }

  function erasePlaceholder(text, i = text.length) {
    if (i > 0) {
      searchInput.setAttribute("placeholder", text.substring(0, i - 1));
      setTimeout(() => erasePlaceholder(text, i - 1), 50);
    } else {
      index = (index + 1) % placeholderTexts.length;
      setTimeout(() => typePlaceholder(placeholderTexts[index]), 500);
    }
  }
  typePlaceholder(placeholderTexts[index]);
}
// ========================== Hero Input Type Js End =====================

// newsletter height set in variable

let newsletterHeight = $(".subscribe-section").height();
document.documentElement.style.setProperty("--newsletter-h", newsletterHeight + "px");



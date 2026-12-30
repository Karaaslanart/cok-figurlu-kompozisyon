/**
 * 12. Sınıf Görsel Sanatlar — Çok Figürlü Kompozisyon Çizimi
 * Tüm 15 sahnenin etkileşimli bileşen ve animasyon motoru.
 */
(function (global) {
  "use strict";

  const PALETTE_ICON_SVG =
    '<svg class="palette-bullet" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="currentColor" d="M12 2C6.49 2 2 6.03 2 11c0 3.04 2.13 5.5 5 5.5h1.5c.83 0 1.5.67 1.5 1.5 0 .39-.15.74-.39 1.01-.23.26-.38.61-.38.99 0 .83.67 1.5 1.5 1.5H12c5.51 0 10-4.03 10-9S17.51 2 12 2zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 8 6.5 8 8 8.67 8 9.5 7.33 11 6.5 11zm3-4C8.67 7 8 6.33 8 5.5S8.67 4 9.5 4s1.5.67 1.5 1.5S10.33 7 9.5 7zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 4 14.5 4s1.5.67 1.5 1.5S15.33 7 14.5 7zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 8 17.5 8s1.5.67 1.5 1.5S18.33 11 17.5 11z"/>' +
    "</svg>";

  const QUIZ_LETTER_PATHS = {
    A: "M17.93 13.11C17.9 13.56 17.81 14 17.67 14.44L16.01 19.59L19.9 19.59L18.27 14.48C18.15 14.1 18.07 13.64 18.02 13.11L17.93 13.11ZM16.03 10.4L20.09 10.4L25.5 25.6L21.77 25.6L20.69 22.22L15.28 22.22L14.21 25.6L10.5 25.6L16.03 10.4Z",
    B: "M15.72 19.07L15.72 23.08L17.57 23.08C18.36 23.08 18.98 22.89 19.43 22.53C19.88 22.16 20.1 21.66 20.1 21.02C20.1 20.41 19.88 19.94 19.44 19.59C19 19.24 18.38 19.07 17.59 19.07L15.72 19.07ZM15.72 12.92L15.72 16.53L17.22 16.53C17.93 16.53 18.48 16.36 18.89 16.01C19.3 15.67 19.5 15.2 19.5 14.6C19.5 13.48 18.67 12.92 17 12.92L15.72 12.92ZM12.29 10.4L17.83 10.4C19.52 10.4 20.82 10.71 21.74 11.33C22.65 11.95 23.1 12.83 23.1 13.96C23.1 14.78 22.83 15.5 22.27 16.11C21.72 16.73 21.01 17.16 20.15 17.4L20.15 17.44C21.23 17.57 22.09 17.97 22.74 18.64C23.38 19.3 23.71 20.11 23.71 21.06C23.71 22.46 23.21 23.56 22.21 24.38C21.22 25.19 19.86 25.6 18.13 25.6L12.29 25.6L12.29 10.4Z",
    C: "M20.1 10.4C21.54 10.4 22.75 10.58 23.73 10.94L23.73 14.13C22.75 13.54 21.62 13.25 20.37 13.25C18.99 13.25 17.87 13.68 17.03 14.55C16.18 15.42 15.76 16.59 15.76 18.08C15.76 19.5 16.16 20.63 16.95 21.47C17.75 22.32 18.83 22.74 20.18 22.74C21.47 22.74 22.66 22.43 23.73 21.8L23.73 24.82C22.66 25.34 21.26 25.6 19.53 25.6C17.27 25.6 15.5 24.94 14.21 23.61C12.92 22.29 12.27 20.52 12.27 18.31C12.27 15.96 13 14.06 14.45 12.59C15.9 11.13 17.78 10.4 20.1 10.4Z",
    D: "M14.68 13.19L14.68 22.82L16.38 22.82C17.86 22.82 19.03 22.38 19.87 21.49C20.72 20.6 21.14 19.39 21.14 17.85C21.14 16.4 20.72 15.26 19.88 14.43C19.04 13.6 17.87 13.19 16.36 13.19L14.68 13.19ZM11.26 10.4L16.64 10.4C22.04 10.4 24.74 12.87 24.74 17.81C24.74 20.18 24 22.07 22.53 23.48C21.06 24.89 19.1 25.6 16.64 25.6L11.26 25.6L11.26 10.4Z"
  };

  const PRINCIPLE_ICONS = {
    denge:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Center vertical dashed symmetry/balance axis */
      '<line x1="115" y1="8" x2="115" y2="96" stroke="rgba(255,255,255,0.42)" stroke-width="1.8" stroke-dasharray="4.5 4.5" stroke-linecap="round" />' +
      /* Left side: 2 equal-height white figures */
      '<g fill="#ffffff">' +
        '<g transform="translate(46,54)">' +
          '<circle cx="0" cy="-31" r="6.2" />' +
          '<path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" />' +
        '</g>' +
        '<g transform="translate(83,54)">' +
          '<circle cx="0" cy="-31" r="6.2" />' +
          '<path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" />' +
        '</g>' +
      '</g>' +
      /* Right side: 1 large figure + 2 smaller stepping back/higher */
      '<g fill="#ffffff">' +
        '<g transform="translate(148,54)">' +
          '<circle cx="0" cy="-31" r="6.2" />' +
          '<path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" />' +
        '</g>' +
        '<g transform="translate(177,61) scale(0.74)">' +
          '<circle cx="0" cy="-31" r="6.2" />' +
          '<path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" />' +
        '</g>' +
        '<g transform="translate(199,49) scale(0.68)">' +
          '<circle cx="0" cy="-31" r="6.2" />' +
          '<path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" />' +
        '</g>' +
      '</g>' +
      "</svg>",
    odak:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Subtle converging dashed sightlines toward center focal figure */
      '<g stroke="rgba(255,255,255,0.34)" stroke-width="1.3" stroke-dasharray="4 4">' +
        '<line x1="64" y1="8" x2="100" y2="38" />' +
        '<line x1="176" y1="8" x2="140" y2="38" />' +
        '<line x1="66" y1="95" x2="100" y2="66" />' +
        '<line x1="174" y1="95" x2="140" y2="66" />' +
      '</g>' +
      /* Back-row muted crowd figures (left & right) */
      '<g fill="rgba(255,255,255,0.36)">' +
        '<g transform="translate(46,49) scale(0.56)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(72,44) scale(0.56)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(168,44) scale(0.56)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(194,49) scale(0.56)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
      '</g>' +
      /* Mid-row crowd figures */
      '<g fill="rgba(255,255,255,0.68)">' +
        '<g transform="translate(86,55) scale(0.68)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(154,55) scale(0.68)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(59,70) scale(0.78)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
      '</g>' +
      /* Foreground crisp white side figures */
      '<g fill="#ffffff">' +
        '<g transform="translate(31,61) scale(0.74)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(182,70) scale(0.78)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
        '<g transform="translate(209,58) scale(0.74)"><circle cx="0" cy="-31" r="6.2" /><path d="M-7 -22 H7 C10.4 -22 12.6 -19.8 12.6 -16.4 V-0.5 C12.6 1.8 9.2 1.8 9.2 -0.5 V-13.5 H7.2 V26.5 C7.2 29.6 1.8 29.6 1.8 26.5 V6.2 H-1.8 V26.5 C-1.8 29.6 -7.2 29.6 -7.2 26.5 V-13.5 H-9.2 V-0.5 C-9.2 1.8 -12.6 1.8 -12.6 -0.5 V-16.4 C-12.6 -19.8 -10.4 -22 -7 -22 Z" /></g>' +
      '</g>' +
      /* Coral-orange focal halos, ground rings & burst rays */
      '<g stroke="#ee6347" stroke-linecap="round">' +
        '<circle cx="120" cy="49" r="24" stroke-width="1.3" opacity="0.58" />' +
        '<circle cx="120" cy="49" r="19" stroke-width="1.5" opacity="0.85" />' +
        '<ellipse cx="120" cy="87" rx="22" ry="7.5" stroke-width="1.2" opacity="0.48" />' +
        '<ellipse cx="120" cy="87" rx="15" ry="5" stroke-width="1.6" opacity="0.92" />' +
        '<line x1="120" y1="8" x2="120" y2="15" stroke-width="2" />' +
        '<line x1="108" y1="11" x2="112" y2="17" stroke-width="1.8" />' +
        '<line x1="132" y1="11" x2="128" y2="17" stroke-width="1.8" />' +
        '<line x1="100" y1="18" x2="105" y2="22" stroke-width="1.6" opacity="0.8" />' +
        '<line x1="140" y1="18" x2="135" y2="22" stroke-width="1.6" opacity="0.8" />' +
      '</g>' +
      /* Center vivid coral-orange focal figure */
      '<g transform="translate(120,57)" fill="#ee6347" stroke="#0d3d3c" stroke-width="3" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.2 -22 H7.2 C10.8 -22 13 -19.8 13 -16.2 V0 C13 2.2 9.4 2.2 9.4 0 V-13.2 H7.4 V28.5 C7.4 31.6 1.8 31.6 1.8 28.5 V6.8 H-1.8 V28.5 C-1.8 31.6 -7.4 31.6 -7.4 28.5 V-13.2 H-9.4 V0 C-9.4 2.2 -13 2.2 -13 0 V-16.2 C-13 -19.8 -10.8 -22 -7.2 -22 Z" />' +
      '</g>' +
      "</svg>",
    hareket:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Sweeping translucent coral flow ribbon + dynamic curved arrows */
      '<path d="M22 72 C52 72, 66 39, 98 44 C132 49, 146 82, 178 76 C198 72, 208 42, 224 22" stroke="rgba(238,99,71,0.28)" stroke-width="10" stroke-linecap="round" />' +
      '<path d="M18 70 C54 68, 66 36, 100 42 C134 48, 146 80, 178 73 C197 68, 207 34, 224 19" stroke="#ee6347" stroke-width="2.4" stroke-linecap="round" />' +
      '<polyline points="216,17 225,18 223,27" stroke="#ee6347" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />' +
      '<path d="M96 50 C128 60, 148 86, 182 81 C198 78, 210 64, 219 52" stroke="#ee6347" stroke-width="2" stroke-linecap="round" />' +
      '<polyline points="212,52 220,51 219,59" stroke="#ee6347" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
      '<path d="M16 64 C48 64, 68 30, 104 38 C134 45, 142 90, 178 85 C200 82, 208 46, 223 32" stroke="rgba(238,99,71,0.68)" stroke-width="1.3" stroke-dasharray="2.5 4" stroke-linecap="round" />' +
      /* Subtle white motion wind streaks */
      '<path d="M52 34 C66 26, 80 18, 100 18" stroke="rgba(255,255,255,0.48)" stroke-width="1.4" stroke-linecap="round" />' +
      '<polyline points="96,15 101,18 96,21" stroke="rgba(255,255,255,0.48)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />' +
      '<path d="M180 88 C194 86, 204 79, 214 70" stroke="rgba(255,255,255,0.42)" stroke-width="1.3" stroke-linecap="round" />' +
      '<polyline points="209,70 214,69.5 213.5,74.5" stroke="rgba(255,255,255,0.42)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />' +
      /* 4 escalating white action figures (walk -> run -> sprint -> leap) */
      '<g fill="#ffffff">' +
        /* 1. Walking */
        '<g transform="translate(39,58)">' +
          '<circle cx="1.5" cy="-21" r="4.8" />' +
          '<path d="M-1.5 -14 L5 -12 L11.5 -4.5 C13 -2.8 10.6 -0.2 9 -1.8 L4.2 -6.8 L2.6 4.8 L9.8 25 C10.8 27.6 6.8 29.2 5.8 26.5 L-0.4 9.5 L-4.5 16 L-9 26.5 C-10.2 29 -14 27.2 -12.8 24.6 L-7.8 13 L-3 3.2 L-2.4 -6 L-6.8 -2.2 L-8.6 5.2 C-9.2 7.5 -12.8 6.6 -12.2 4.2 L-10 -5.4 L-1.5 -14 Z" />' +
        '</g>' +
        /* 2. Running */
        '<g transform="translate(86,51)">' +
          '<circle cx="3" cy="-22" r="4.8" />' +
          '<path d="M-0.5 -14.5 L6.5 -12.5 L15 -14 C17.4 -14.4 18 -10.8 15.6 -10.2 L6.5 -7.5 L3.8 2.2 L12.5 12.2 L16.2 24.2 C17 26.8 13.2 28 12.3 25.4 L8.8 14.8 L0.8 7.2 L-5.8 15.8 L-15.8 16.2 C-18.4 16.3 -18.6 12.4 -16 12.2 L-8.2 11.8 L-2.5 2.5 L-1.6 -7.2 L-8.2 -4.2 L-11.5 1.8 C-12.8 4 -16 2.2 -14.7 0 L-10.5 -7.8 L-0.5 -14.5 Z" />' +
        '</g>' +
        /* 3. Forward sprint */
        '<g transform="translate(131,56)">' +
          '<circle cx="6.5" cy="-16.5" r="4.6" />' +
          '<path d="M0 -11.5 L7.2 -9.5 L15 -4.2 C17.2 -2.8 15.2 0.4 13 -1 L6.2 -5 L2.5 4.2 L11.2 12.5 L7.5 22.8 C6.5 25.4 2.8 24 3.8 21.4 L6.4 14.2 L-1.2 7.8 L-7.5 16.8 L-14.2 23.2 C-16.2 25 -19 22.2 -17 20.3 L-10.8 14.2 L-3.5 3.6 L-1.5 -5.2 L-9 -4.5 L-14.8 -1.2 C-17 0 -18.8 -3.2 -16.6 -4.5 L-9.8 -8.8 L0 -11.5 Z" />' +
        '</g>' +
        /* 4. Dynamic leap */
        '<g transform="translate(174,43)">' +
          '<circle cx="4" cy="-22" r="4.8" />' +
          '<path d="M-0.5 -15 L6.8 -12.8 L14.5 -16.8 C16.8 -18 18.6 -14.8 16.3 -13.5 L7.5 -8.5 L4.5 2.5 L13.8 8.5 L11.5 21.2 C11 23.8 7.2 23.2 7.6 20.5 L9.4 11 L0.5 6.8 L-4.2 18.5 L-9.5 26.8 C-11 29.2 -14.4 27 -12.9 24.6 L-8.2 16.8 L-2.4 2.8 L-1.5 -7.5 L-8.4 -3.8 L-10.8 3.5 C-11.6 5.8 -15.2 4.6 -14.4 2.2 L-11.2 -6.8 L-0.5 -15 Z" />' +
        '</g>' +
      '</g>' +
      "</svg>",
    ritim:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Coral rhythmic pulse line along baseline */
      '<path d="M22 86 H44 L48 79 L52 91 L56 86 H76 L80 79 L84 91 L88 86 H112 L116 79 L120 91 L124 86 H144 L148 79 L152 91 L156 86 H182 L186 79 L190 91 L194 86 H214" stroke="#ee6347" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.88" />' +
      /* Connecting rhythmic bounce arcs between figures + subtle peak ripples */
      '<g stroke="rgba(255,255,255,0.45)" stroke-width="1.3" stroke-linecap="round">' +
        '<path d="M44 46 C50 38, 56 38, 62 46" />' +
        '<path d="M76 64 C82 72, 90 72, 96 64" stroke-dasharray="3 3" />' +
        '<path d="M114 66 C120 73, 127 73, 132 66" stroke-dasharray="3 3" />' +
        '<path d="M148 47 C154 39, 160 39, 166 47" />' +
        '<path d="M186 67 C192 73, 198 73, 203 67" stroke-dasharray="3 3" />' +
        '<path d="M62 19 C67 14, 75 14, 80 19" stroke="rgba(238,99,71,0.72)" />' +
        '<path d="M65 23 C68 20, 74 20, 77 23" stroke="rgba(238,99,71,0.52)" />' +
        '<path d="M167 17 C173 12, 182 12, 188 17" stroke="rgba(238,99,71,0.72)" />' +
        '<path d="M170 21 C174 18, 181 18, 185 21" stroke="rgba(238,99,71,0.52)" />' +
      '</g>' +
      /* 6 white rhythmic figures across the card */
      '<g fill="#ffffff">' +
        /* 1. Walking */
        '<g transform="translate(36,57) scale(0.82)">' +
          '<circle cx="1.5" cy="-21" r="4.8" />' +
          '<path d="M-1.5 -14 L5 -12 L11.5 -4.5 C13 -2.8 10.6 -0.2 9 -1.8 L4.2 -6.8 L2.6 4.8 L9.8 25 C10.8 27.6 6.8 29.2 5.8 26.5 L-0.4 9.5 L-4.5 16 L-9 26.5 C-10.2 29 -14 27.2 -12.8 24.6 L-7.8 13 L-3 3.2 L-2.4 -6 L-6.8 -2.2 L-8.6 5.2 C-9.2 7.5 -12.8 6.6 -12.2 4.2 L-10 -5.4 L-1.5 -14 Z" />' +
        '</g>' +
        /* 2. Tall stepping */
        '<g transform="translate(71,54) scale(0.84)">' +
          '<circle cx="0.5" cy="-22" r="4.8" />' +
          '<path d="M-3.5 -15 L4 -14 L10.5 -4 C11.8 -2 8.8 0 7.4 -2 L3.2 -8.2 L3 5 L8 26 C8.6 28.8 4.4 29.6 3.8 26.8 L-0.2 9.5 L-2.8 26.8 C-3.2 29.6 -7.4 29 -7 26.2 L-4.2 5 L-3.8 -8 L-5.8 -0.5 C-6.4 1.8 -9.8 0.8 -9.2 -1.5 L-6.5 -11.8 L-3.5 -15 Z" />' +
        '</g>' +
        /* 3. Striding */
        '<g transform="translate(104,59) scale(0.8)">' +
          '<circle cx="2" cy="-21" r="4.8" />' +
          '<path d="M-1.2 -14 L5.5 -12 L13.5 -6.5 C15.4 -5.2 13.2 -2 11.4 -3.2 L4.8 -7.5 L2.8 4.2 L11.5 23.5 C12.6 26 8.8 27.8 7.7 25.2 L-0.2 8.8 L-5.2 15.8 L-10.8 25.2 C-12.2 27.6 -15.6 25.4 -14.2 23 L-8.6 13.2 L-3 3.2 L-2.2 -6.2 L-8 -2.8 L-11 3.8 C-12 6 -15.4 4.4 -14.4 2.2 L-10.5 -6.2 L-1.2 -14 Z" />' +
        '</g>' +
        /* 4. Walking */
        '<g transform="translate(139,58) scale(0.82)">' +
          '<circle cx="1.5" cy="-21" r="4.8" />' +
          '<path d="M-1.5 -14 L5 -12 L11.5 -4.5 C13 -2.8 10.6 -0.2 9 -1.8 L4.2 -6.8 L2.6 4.8 L9.8 25 C10.8 27.6 6.8 29.2 5.8 26.5 L-0.4 9.5 L-4.5 16 L-9 26.5 C-10.2 29 -14 27.2 -12.8 24.6 L-7.8 13 L-3 3.2 L-2.4 -6 L-6.8 -2.2 L-8.6 5.2 C-9.2 7.5 -12.8 6.6 -12.2 4.2 L-10 -5.4 L-1.5 -14 Z" />' +
        '</g>' +
        /* 5. High energetic leap */
        '<g transform="translate(174,52) scale(0.82)">' +
          '<circle cx="3" cy="-22" r="4.8" />' +
          '<path d="M-0.5 -15 L6.8 -12.8 L14.8 -16.8 C17 -18 18.8 -14.8 16.6 -13.5 L7.6 -8.5 L4.5 2.5 L14 8.5 L11.8 21.5 C11.2 24.2 7.4 23.4 7.8 20.8 L9.6 11.2 L0.5 6.8 L-4.2 18.8 L-9.5 27 C-11 29.4 -14.4 27.2 -12.9 24.8 L-8.2 17 L-2.4 2.8 L-1.5 -7.5 L-8.4 -3.8 L-10.8 3.5 C-11.6 5.8 -15.2 4.6 -14.4 2.2 L-11.2 -6.8 L-0.5 -15 Z" />' +
        '</g>' +
        /* 6. Walking */
        '<g transform="translate(206,58) scale(0.82)">' +
          '<circle cx="1.5" cy="-21" r="4.8" />' +
          '<path d="M-1.5 -14 L5 -12 L11.5 -4.5 C13 -2.8 10.6 -0.2 9 -1.8 L4.2 -6.8 L2.6 4.8 L9.8 25 C10.8 27.6 6.8 29.2 5.8 26.5 L-0.4 9.5 L-4.5 16 L-9 26.5 C-10.2 29 -14 27.2 -12.8 24.6 L-7.8 13 L-3 3.2 L-2.4 -6 L-6.8 -2.2 L-8.6 5.2 C-9.2 7.5 -12.8 6.6 -12.2 4.2 L-10 -5.4 L-1.5 -14 Z" />' +
        '</g>' +
      '</g>' +
      "</svg>",
    birlik:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Intersecting coral-orange circle + white unifying triangle */
      '<circle cx="120" cy="56" r="39" stroke="#ee6347" stroke-width="1.8" opacity="0.88" />' +
      '<polygon points="120,8 73,88 167,88" stroke="rgba(255,255,255,0.68)" stroke-width="1.7" stroke-linejoin="round" fill="rgba(255,255,255,0.06)" />' +
      /* Top peak white bust */
      '<g fill="#ffffff" stroke="#145655" stroke-width="3" paint-order="stroke fill">' +
        '<path d="M108 48 C108 40 113 36 120 36 C127 36 132 40 132 48 Z" />' +
        '<circle cx="120" cy="27.5" r="6.4" />' +
      '</g>' +
      /* Mid-left & mid-right muted white busts */
      '<g fill="rgba(255,255,255,0.58)" stroke="#145655" stroke-width="3" paint-order="stroke fill">' +
        '<path d="M93 68 C93 58 98 54 106 54 C114 54 119 58 119 68 Z" />' +
        '<circle cx="106" cy="45.5" r="6.2" />' +
        '<path d="M121 68 C121 58 126 54 134 54 C142 54 147 58 147 68 Z" />' +
        '<circle cx="134" cy="45.5" r="6.2" />' +
      '</g>' +
      /* Bottom-left & bottom-right crisp white busts */
      '<g fill="#ffffff" stroke="#145655" stroke-width="3" paint-order="stroke fill">' +
        '<path d="M82 85 C82 74 87 69 95 69 C103 69 108 74 108 85 C101 87.5 89 87.5 82 85 Z" />' +
        '<circle cx="95" cy="61" r="6.2" />' +
        '<path d="M132 85 C132 74 137 69 145 69 C153 69 158 74 158 85 C151 87.5 139 87.5 132 85 Z" />' +
        '<circle cx="145" cy="61" r="6.2" />' +
      '</g>' +
      /* Bottom-center coral-orange focal bust */
      '<g fill="#ee6347" stroke="#0d3d3c" stroke-width="3.4" paint-order="stroke fill">' +
        '<path d="M104 86 C104 73 110 67 120 67 C130 67 136 73 136 86 C128 89 112 89 104 86 Z" />' +
        '<circle cx="120" cy="57.5" r="7.2" />' +
      '</g>' +
      "</svg>",
    ortusme:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Left overlapping trio: back muted -> mid white -> front coral (outer-only stroke via paint-order) */
      '<g transform="translate(97,44) scale(0.9)" fill="rgba(255,255,255,0.74)" stroke="#125554" stroke-width="3.6" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(80,53) scale(0.95)" fill="#ffffff" stroke="#125554" stroke-width="3.8" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(61,62)" fill="#ee6347" stroke="#104d4c" stroke-width="3.8" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      /* Right overlapping pair: back white -> front white (outer-only stroke) */
      '<g transform="translate(174,53) scale(0.95)" fill="rgba(255,255,255,0.88)" stroke="#125554" stroke-width="3.6" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(154,62)" fill="#ffffff" stroke="#104d4c" stroke-width="3.8" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      "</svg>",
    derinlik:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* Horizon line + converging perspective rays to vanishing point (150, 50) */
      '<line x1="16" y1="50" x2="224" y2="50" stroke="rgba(255,255,255,0.28)" stroke-width="1.3" />' +
      '<g stroke="rgba(255,255,255,0.25)" stroke-width="1.2">' +
        '<line x1="18" y1="25" x2="150" y2="50" />' +
        '<line x1="18" y1="75" x2="150" y2="50" />' +
        '<line x1="222" y1="25" x2="150" y2="50" />' +
        '<line x1="222" y1="75" x2="150" y2="50" />' +
      '</g>' +
      '<g stroke="#ee6347" stroke-width="1.4" stroke-dasharray="4.5 4" opacity="0.82">' +
        '<line x1="24" y1="9" x2="150" y2="50" />' +
        '<line x1="24" y1="93" x2="150" y2="50" />' +
        '<line x1="216" y1="9" x2="150" y2="50" />' +
        '<line x1="216" y1="93" x2="150" y2="50" />' +
      '</g>' +
      /* Left receding trio: large coral -> medium white -> small muted */
      '<g transform="translate(56,57) scale(1.16)" fill="#ee6347" stroke="#104d4c" stroke-width="3" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(99,54) scale(0.72)" fill="#ffffff">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(125,52) scale(0.42)" fill="rgba(255,255,255,0.62)">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      /* Right receding pair: small muted -> medium-large white */
      '<g transform="translate(172,52) scale(0.42)" fill="rgba(255,255,255,0.62)">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(196,54) scale(0.72)" fill="#ffffff">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      "</svg>",
    planlar:
      '<svg class="hub-icon-svg" viewBox="0 0 240 104" fill="none" aria-hidden="true">' +
      /* 3 perspective depth planes (Arka -> Orta -> Ön) */
      '<polygon points="44,44 196,44 208,60 32,60" fill="rgba(255,255,255,0.08)" />' +
      '<polygon points="32,60 208,60 220,78 20,78" fill="rgba(255,255,255,0.14)" />' +
      '<polygon points="20,78 220,78 232,96 8,96" fill="rgba(255,255,255,0.22)" />' +
      '<g stroke="rgba(255,255,255,0.34)" stroke-width="1.2" stroke-dasharray="4 4">' +
        '<line x1="44" y1="44" x2="196" y2="44" />' +
        '<line x1="32" y1="60" x2="208" y2="60" />' +
        '<line x1="20" y1="78" x2="220" y2="78" />' +
      '</g>' +
      '<line x1="8" y1="96" x2="232" y2="96" stroke="rgba(255,255,255,0.68)" stroke-width="1.8" stroke-linecap="round" />' +
      /* Light foreground pedestal under coral front figure */
      '<path d="M51 96 L59 87 H99 L107 96 Z" fill="rgba(255,255,255,0.72)" />' +
      /* Subtle ground ellipses under figures */
      '<g fill="rgba(255,255,255,0.18)">' +
        '<ellipse cx="46" cy="51" rx="9" ry="2.6" />' +
        '<ellipse cx="192" cy="51" rx="9" ry="2.6" />' +
        '<ellipse cx="131" cy="69" rx="12" ry="3.4" />' +
        '<ellipse cx="164" cy="88" rx="15" ry="4.4" />' +
      '</g>' +
      /* Arka plan: 2 small muted figures */
      '<g fill="rgba(255,255,255,0.74)">' +
        '<g transform="translate(46,35) scale(0.56)"><circle cx="0" cy="-31" r="6.4" /><path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" /></g>' +
        '<g transform="translate(192,35) scale(0.56)"><circle cx="0" cy="-31" r="6.4" /><path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" /></g>' +
      '</g>' +
      /* Orta plan: medium white figure */
      '<g transform="translate(131,47) scale(0.76)" fill="rgba(255,255,255,0.88)">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      /* Ön plan: large right white figure + large left coral figure (outer-only stroke) */
      '<g transform="translate(164,61) scale(0.95)" fill="#ffffff" stroke="#125554" stroke-width="3" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      '<g transform="translate(79,59) scale(1.1)" fill="#ee6347" stroke="#104d4c" stroke-width="3" paint-order="stroke fill" stroke-linejoin="round">' +
        '<circle cx="0" cy="-31" r="6.4" />' +
        '<path d="M-7.4 -22 H7.4 C11 -22 13.4 -19.6 13.4 -16 V0.5 C13.4 2.8 9.6 2.8 9.6 0.5 V-13 H7.6 V27 C7.6 30.2 1.8 30.2 1.8 27 V6.5 H-1.8 V27 C-1.8 30.2 -7.6 30.2 -7.6 27 V-13 H-9.6 V0.5 C-9.6 2.8 -13.4 2.8 -13.4 0.5 V-16 C-13.4 -19.6 -11 -22 -7.4 -22 Z" />' +
      '</g>' +
      "</svg>"
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  let fxIdSeq = 1;

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function appendArrowGroup(svg, x1, y1, x2, y2, cls, delaySec) {
    const g = svgEl("g", { class: cls || "fx-arrow-grp" });
    if (delaySec) g.style.setProperty("--fx-delay", delaySec + "s");

    const line = svgEl("line", {
      x1: x1, y1: y1, x2: x2, y2: y2,
      pathLength: 100,
      class: "fx-draw-line"
    });
    g.appendChild(line);

    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 4.2;
    const spread = 0.46;
    const ax1 = x2 - hl * Math.cos(ang - spread);
    const ay1 = y2 - hl * Math.sin(ang - spread);
    const ax2 = x2 - hl * Math.cos(ang + spread);
    const ay2 = y2 - hl * Math.sin(ang + spread);
    const head = svgEl("polyline", {
      points: ax1.toFixed(2) + "," + ay1.toFixed(2) + " " + x2 + "," + y2 + " " + ax2.toFixed(2) + "," + ay2.toFixed(2),
      class: "fx-arrow-head"
    });
    g.appendChild(head);
    svg.appendChild(g);
  }

  function buildArtFxLayer(overlay, timedHighlights) {
    const layer = document.createElement("div");
    layer.className = "art-fx-layer";

    if (overlay && typeof overlay.revealAt === "number") {
      layer.dataset.revealAt = String(overlay.revealAt);
      if (typeof overlay.hideAt === "number") {
        layer.dataset.hideAt = String(overlay.hideAt);
        layer.classList.add("is-windowed-emboss");
      } else {
        layer.classList.add("is-awaiting-reveal");
      }
    }

    if (overlay) {
      if (overlay.type === "sheen") {
        const sheen = document.createElement("div");
        sheen.className = "fx-sheen-bar";
        layer.appendChild(sheen);
      } else if (overlay.type === "light-rays") {
        const rays = document.createElement("div");
        rays.className = "fx-light-rays";
        layer.appendChild(rays);
      } else if (overlay.type === "cutout-emboss" && overlay.cutoutSrc) {
        layer.classList.add("is-cutout-emboss");
        const dim = document.createElement("div");
        dim.className = "fx-cutout-dim";
        layer.appendChild(dim);

        const cutImg = document.createElement("img");
        cutImg.className = "fx-cutout-img";
        cutImg.loading = "eager";
        cutImg.decoding = "sync";
        cutImg.src = overlay.cutoutSrc;
        cutImg.alt = "";
        cutImg.setAttribute("aria-hidden", "true");
        cutImg.draggable = false;
        if (overlay.origin) {
          cutImg.style.transformOrigin = overlay.origin;
        }
        if (typeof overlay.scale === "number") {
          cutImg.style.setProperty("--cutout-scale", String(overlay.scale));
        }
        if (overlay.liftY) {
          cutImg.style.setProperty("--cutout-lift", String(overlay.liftY));
        }
        layer.appendChild(cutImg);
      } else if (overlay.type === "cutout-sequence" && overlay.stages && overlay.stages.length) {
        layer.classList.add("is-cutout-emboss", "is-cutout-sequence");
        const dim = document.createElement("div");
        dim.className = "fx-cutout-dim fx-cutout-seq-dim";
        layer.appendChild(dim);

        overlay.stages.forEach(function (st) {
          const stWrap = document.createElement("div");
          stWrap.className = "fx-cutout-stage" + (st.mode ? " is-mode-" + st.mode : "");
          stWrap.dataset.start = String(st.start);
          stWrap.dataset.end = String(st.end);
          if (st.mode) stWrap.dataset.mode = st.mode;

          if (st.mode === "tint") {
            const tintDiv = document.createElement("div");
            tintDiv.className = "fx-cutout-tint-mask";
            tintDiv.setAttribute("aria-hidden", "true");
            tintDiv.style.setProperty("--cutout-tint", st.tintColor || "rgba(30, 107, 102, 0.28)");
            const urlVal = 'url("' + st.cutoutSrc + '")';
            tintDiv.style.webkitMaskImage = urlVal;
            tintDiv.style.maskImage = urlVal;
            stWrap.appendChild(tintDiv);
          } else if (st.mode === "hand-hatch") {
            if (st.cutoutSrc) {
              const revImg = document.createElement("img");
              revImg.className = "fx-cutout-stage-img fx-hatch-reveal-img";
              revImg.loading = "eager";
              revImg.decoding = "sync";
              revImg.src = st.cutoutSrc;
              revImg.alt = "";
              revImg.setAttribute("aria-hidden", "true");
              revImg.draggable = false;
              revImg.style.clipPath = "inset(0 0 100% 0)";
              stWrap.appendChild(revImg);
            }
            if (st.strokes && st.strokes.length) {
              const hSvg = svgEl("svg", {
                class: "fx-hand-hatch-svg",
                viewBox: "0 0 100 100",
                preserveAspectRatio: "none",
                "aria-hidden": "true"
              });
              const totalSpan = Math.max(0.4, (st.end - st.start) - 0.25);
              const count = st.strokes.length;
              st.strokes.forEach(function (stk, si) {
                const x1 = stk[0], y1 = stk[1], x2 = stk[2], y2 = stk[3];
                const bend = typeof stk[4] === "number" ? stk[4] : 0.45;
                const mx = (x1 + x2) / 2 + bend;
                const my = (y1 + y2) / 2 - bend * 0.35;
                const t0 = typeof stk[5] === "number" ? stk[5] : (st.start + (si / count) * (totalSpan * 0.86));
                const dur = typeof stk[6] === "number" ? stk[6] : Math.max(0.14, (totalSpan / count) * 2.4);
                const p = svgEl("path", {
                  d: "M " + x1 + " " + y1 + " Q " + mx.toFixed(2) + " " + my.toFixed(2) + " " + x2 + " " + y2,
                  pathLength: "100",
                  class: "fx-hatch-stroke",
                  "stroke-dasharray": "100",
                  "stroke-dashoffset": "100",
                  "data-t0": t0.toFixed(3),
                  "data-t1": (t0 + dur).toFixed(3)
                });
                if (typeof stk[7] === "number") {
                  p.style.strokeWidth = String(stk[7]);
                }
                hSvg.appendChild(p);
              });
              stWrap.appendChild(hSvg);
            }
          } else if (st.mode === "hand-contour") {
            if (st.paths && st.paths.length) {
              const cSvg = svgEl("svg", {
                class: "fx-hand-contour-svg",
                viewBox: "0 0 100 100",
                preserveAspectRatio: "none",
                "aria-hidden": "true"
              });
              const totalSpan = Math.max(0.4, (st.end - st.start) - 0.2);
              const count = st.paths.length;
              st.paths.forEach(function (pt, pi) {
                const t0 = typeof pt.t0 === "number" ? pt.t0 : (st.start + (pi / count) * (totalSpan * 0.75));
                const t1 = typeof pt.t1 === "number" ? pt.t1 : Math.min(st.end - 0.15, t0 + totalSpan * 0.45);
                const p = svgEl("path", {
                  d: pt.d,
                  pathLength: "100",
                  class: "fx-contour-stroke",
                  "stroke-dasharray": "100",
                  "stroke-dashoffset": "100",
                  "data-t0": t0.toFixed(3),
                  "data-t1": t1.toFixed(3)
                });
                if (typeof pt.width === "number") {
                  p.style.strokeWidth = String(pt.width);
                }
                cSvg.appendChild(p);
              });
              stWrap.appendChild(cSvg);
            }
          } else {
            const cutImg = document.createElement("img");
            cutImg.className = "fx-cutout-stage-img";
            cutImg.loading = "eager";
            cutImg.decoding = "sync";
            cutImg.src = st.cutoutSrc;
            cutImg.alt = "";
            cutImg.setAttribute("aria-hidden", "true");
            cutImg.draggable = false;
            if (st.origin) {
              cutImg.style.transformOrigin = st.origin;
            }
            if (typeof st.scale === "number") {
              cutImg.style.setProperty("--cutout-scale", String(st.scale));
            }
            if (st.liftY) {
              cutImg.style.setProperty("--cutout-lift", String(st.liftY));
            }
            stWrap.appendChild(cutImg);
          }
          layer.appendChild(stWrap);
        });
      } else if (overlay.type === "planes" && overlay.bands) {
        overlay.bands.forEach(function (b, idx) {
          const band = document.createElement("div");
          band.className = "fx-plane-band fx-plane-" + idx;
          band.style.top = b.y + "%";
          band.style.height = b.h + "%";
          band.style.setProperty("--plane-idx", String(idx));
          const tag = document.createElement("span");
          tag.className = "fx-plane-tag";
          tag.textContent = b.label;
          band.appendChild(tag);
          layer.appendChild(band);
        });
      } else {
        const svg = svgEl("svg", {
          class: "art-fx-svg",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none"
        });

        if (overlay.type === "triangle" && overlay.points) {
          const poly = svgEl("polygon", {
            points: overlay.points,
            pathLength: 100,
            class: "fx-geo-shape fx-draw-poly"
          });
          svg.appendChild(poly);
          overlay.points.trim().split(/\s+/).forEach(function (pt, idx) {
            const xy = pt.split(",");
            if (xy.length === 2) {
              const dot = svgEl("circle", {
                cx: xy[0], cy: xy[1], r: 1.8,
                class: "fx-vertex-dot"
              });
              dot.style.setProperty("--fx-delay", (0.35 + idx * 0.5) + "s");
              svg.appendChild(dot);
            }
          });
        } else if (overlay.type === "circle") {
          const ell = svgEl("ellipse", {
            cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry,
            pathLength: 100,
            class: "fx-geo-shape fx-draw-circle"
          });
          svg.appendChild(ell);
          const dash = svgEl("ellipse", {
            cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry,
            class: "fx-orbit-dash",
            "vector-effect": "non-scaling-stroke"
          });
          svg.appendChild(dash);
        } else if (overlay.type === "diagonal") {
          appendArrowGroup(svg, overlay.x1, overlay.y1, overlay.x2, overlay.y2, "fx-arrow-grp fx-diag-arrow", 0.25);
        } else if (overlay.type === "gaze-arrows" && overlay.arrows) {
          overlay.arrows.forEach(function (a, i) {
            appendArrowGroup(svg, a.x1, a.y1, a.x2, a.y2, "fx-arrow-grp fx-gaze-arrow", 0.35 + i * 0.85);
          });
        } else if (overlay.type === "rhythm") {
          if (overlay.wavePath) {
            const p = svgEl("path", {
              d: overlay.wavePath,
              pathLength: 100,
              class: "fx-rhythm-wave"
            });
            svg.appendChild(p);
          }
          (overlay.beats || []).forEach(function (bt, i) {
            const c = svgEl("circle", {
              cx: bt.cx, cy: bt.cy, r: bt.r || 5,
              class: "fx-rhythm-beat",
              "vector-effect": "non-scaling-stroke"
            });
            c.style.setProperty("--fx-delay", (i * 0.58) + "s");
            svg.appendChild(c);
          });
        } else if (overlay.type === "overlap" && overlay.groups) {
          overlay.groups.forEach(function (grp, i) {
            const ell = svgEl("ellipse", {
              cx: grp.cx, cy: grp.cy, rx: grp.rx, ry: grp.ry,
              class: "fx-overlap-ring " + (grp.layer === "front" ? "is-front" : "is-back"),
              "vector-effect": "non-scaling-stroke"
            });
            ell.style.setProperty("--fx-delay", (i * 0.72) + "s");
            svg.appendChild(ell);
          });
        } else if (overlay.type === "perspective") {
          (overlay.lines || []).forEach(function (ln, i) {
            const line = svgEl("line", {
              x1: ln[0], y1: ln[1], x2: ln[2], y2: ln[3],
              pathLength: 100,
              class: "fx-persp-line"
            });
            line.style.setProperty("--fx-delay", (0.25 + i * 0.42) + "s");
            svg.appendChild(line);
          });
          const vp = svgEl("circle", {
            cx: overlay.vx, cy: overlay.vy, r: 2.2,
            class: "fx-vp-dot"
          });
          svg.appendChild(vp);
          (overlay.bars || []).forEach(function (bar, bi) {
            const bl = svgEl("line", {
              x1: bar.x, y1: bar.y1, x2: bar.x, y2: bar.y2,
              class: "fx-scale-bar",
              "vector-effect": "non-scaling-stroke"
            });
            bl.style.setProperty("--fx-delay", (0.9 + bi * 0.65) + "s");
            svg.appendChild(bl);
          });
        } else if (overlay.type === "atmosphere" && overlay.from && overlay.to) {
          appendArrowGroup(svg, overlay.from.x, overlay.from.y, overlay.to.x, overlay.to.y, "fx-arrow-grp fx-atmo-arrow", 0.25);
          if (overlay.from.label) {
            const lbl1 = document.createElement("span");
            lbl1.className = "fx-callout-pill is-static";
            lbl1.style.left = overlay.from.x + "%";
            lbl1.style.top = Math.min(88, overlay.from.y + 8) + "%";
            lbl1.textContent = overlay.from.label;
            layer.appendChild(lbl1);
          }
          if (overlay.to.label) {
            const lbl2 = document.createElement("span");
            lbl2.className = "fx-callout-pill is-static is-soft";
            lbl2.style.left = overlay.to.x + "%";
            lbl2.style.top = Math.max(12, overlay.to.y - 10) + "%";
            lbl2.textContent = overlay.to.label;
            layer.appendChild(lbl2);
          }
        } else if (overlay.type === "focal-halo") {
          const mId = "fx-mask-" + (fxIdSeq++);
          const defs = svgEl("defs");
          const mask = svgEl("mask", { id: mId });
          mask.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 100, fill: "white" }));
          mask.appendChild(svgEl("ellipse", { cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry, fill: "black" }));
          defs.appendChild(mask);
          svg.appendChild(defs);
          svg.appendChild(svgEl("rect", {
            x: 0, y: 0, width: 100, height: 100,
            fill: "rgba(0, 20, 22, 0.34)",
            mask: "url(#" + mId + ")",
            class: "fx-focal-dim"
          }));
          svg.appendChild(svgEl("ellipse", {
            cx: overlay.cx, cy: overlay.cy, rx: overlay.rx, ry: overlay.ry,
            class: "fx-focal-ring",
            "vector-effect": "non-scaling-stroke"
          }));
        } else if (overlay.type === "symmetry-balance") {
          const ax = typeof overlay.axisX === "number" ? overlay.axisX : 50;
          const axisLine = svgEl("line", {
            x1: ax, y1: 3, x2: ax, y2: 97,
            pathLength: 100,
            class: "fx-sym-axis"
          });
          svg.appendChild(axisLine);
          if (overlay.leftGroup) {
            const lg = svgEl("ellipse", {
              cx: overlay.leftGroup.cx, cy: overlay.leftGroup.cy, rx: overlay.leftGroup.rx, ry: overlay.leftGroup.ry,
              class: "fx-sym-zone",
              "vector-effect": "non-scaling-stroke"
            });
            lg.style.setProperty("--fx-delay", "0.9s");
            svg.appendChild(lg);
          }
          if (overlay.rightGroup) {
            const rg = svgEl("ellipse", {
              cx: overlay.rightGroup.cx, cy: overlay.rightGroup.cy, rx: overlay.rightGroup.rx, ry: overlay.rightGroup.ry,
              class: "fx-sym-zone",
              "vector-effect": "non-scaling-stroke"
            });
            rg.style.setProperty("--fx-delay", "0.9s");
            svg.appendChild(rg);
          }
          const cy = typeof overlay.arrowY === "number" ? overlay.arrowY : 50;
          const centerDot = svgEl("circle", { cx: ax, cy: cy, r: 1.25, class: "fx-vertex-dot" });
          centerDot.style.setProperty("--fx-delay", "0.95s");
          svg.appendChild(centerDot);
          appendArrowGroup(svg, ax - 3.5, cy, ax - 23, cy, "fx-arrow-grp fx-sym-arrow", 1.15);
          appendArrowGroup(svg, ax + 3.5, cy, ax + 23, cy, "fx-arrow-grp fx-sym-arrow", 1.15);
        } else if (overlay.type === "asymmetry-balance") {
          (overlay.diagonals || []).forEach(function (ln, i) {
            const dl = svgEl("line", {
              x1: ln[0], y1: ln[1], x2: ln[2], y2: ln[3],
              pathLength: 100,
              class: "fx-asym-diag"
            });
            dl.style.setProperty("--fx-delay", (0.25 + i * 0.75) + "s");
            svg.appendChild(dl);
          });
          if (overlay.heavyZone) {
            const hz = svgEl("ellipse", {
              cx: overlay.heavyZone.cx, cy: overlay.heavyZone.cy, rx: overlay.heavyZone.rx, ry: overlay.heavyZone.ry,
              class: "fx-asym-heavy",
              "vector-effect": "non-scaling-stroke"
            });
            hz.style.setProperty("--fx-delay", "1.0s");
            svg.appendChild(hz);
          }
          if (overlay.lightZone) {
            const lz = svgEl("ellipse", {
              cx: overlay.lightZone.cx, cy: overlay.lightZone.cy, rx: overlay.lightZone.rx, ry: overlay.lightZone.ry,
              class: "fx-asym-light",
              "vector-effect": "non-scaling-stroke"
            });
            lz.style.setProperty("--fx-delay", "1.45s");
            svg.appendChild(lz);
          }
        } else if (overlay.type === "scan-boxes" && overlay.boxes) {
          if (typeof overlay.lockAt === "number") {
            layer.classList.add("is-lockable-scan");
            layer.dataset.lockAt = String(overlay.lockAt);
          }
          const lockIdx = typeof overlay.lockIndex === "number" ? overlay.lockIndex : (overlay.boxes.length - 1);
          const stepSec = typeof overlay.stepSec === "number" ? overlay.stepSec : 1.1;
          overlay.boxes.forEach(function (bx, i) {
            const r = svgEl("rect", {
              x: bx.x, y: bx.y, width: bx.w, height: bx.h, rx: 2.5,
              class: "fx-scan-box" + (i === lockIdx ? " is-lock-target" : ""),
              "vector-effect": "non-scaling-stroke"
            });
            r.style.setProperty("--fx-delay", (i * stepSec) + "s");
            r.style.setProperty("--fx-total", (overlay.boxes.length * stepSec) + "s");
            svg.appendChild(r);
          });
        }

        layer.appendChild(svg);
      }
    }

    if (timedHighlights && timedHighlights.length) {
      timedHighlights.forEach(function (cue) {
        const cueWrap = document.createElement("div");
        cueWrap.className = "art-timed-cue";
        cueWrap.dataset.start = String(cue.start);
        cueWrap.dataset.end = String(cue.end);

        const svg = svgEl("svg", {
          class: "art-fx-svg",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none"
        });

        if (cue.dim) {
          const mId = "fx-tmask-" + (fxIdSeq++);
          const defs = svgEl("defs");
          const mask = svgEl("mask", { id: mId });
          mask.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 100, fill: "white" }));
          (cue.shapes || []).forEach(function (sh) {
            if (sh.kind === "ellipse") {
              mask.appendChild(svgEl("ellipse", { cx: sh.cx, cy: sh.cy, rx: sh.rx, ry: sh.ry, fill: "black" }));
            } else if (sh.kind === "rect") {
              mask.appendChild(svgEl("rect", { x: sh.x, y: sh.y, width: sh.w, height: sh.h, rx: sh.rx || 3, fill: "black" }));
            }
          });
          defs.appendChild(mask);
          svg.appendChild(defs);
          svg.appendChild(svgEl("rect", {
            x: 0, y: 0, width: 100, height: 100,
            fill: "rgba(0, 22, 24, 0.42)",
            mask: "url(#" + mId + ")"
          }));
        }

        (cue.shapes || []).forEach(function (sh, si) {
          if (sh.kind === "ellipse") {
            const el = svgEl("ellipse", {
              cx: sh.cx, cy: sh.cy, rx: sh.rx, ry: sh.ry,
              class: "fx-spot-ring",
              "vector-effect": "non-scaling-stroke"
            });
            el.style.setProperty("--fx-delay", (si * 0.14) + "s");
            svg.appendChild(el);
          } else if (sh.kind === "rect") {
            const el = svgEl("rect", {
              x: sh.x, y: sh.y, width: sh.w, height: sh.h, rx: sh.rx || 3,
              class: "fx-spot-ring",
              "vector-effect": "non-scaling-stroke"
            });
            el.style.setProperty("--fx-delay", (si * 0.14) + "s");
            svg.appendChild(el);
          } else if (sh.kind === "arrow") {
            appendArrowGroup(svg, sh.x1, sh.y1, sh.x2, sh.y2, "fx-arrow-grp fx-spot-arrow", 0.12 + si * 0.16);
          }
        });

        cueWrap.appendChild(svg);

        if (cue.label) {
          const pill = document.createElement("span");
          pill.className = "fx-callout-pill";
          if (cue.labelPos) {
            pill.style.left = cue.labelPos.x + "%";
            pill.style.top = cue.labelPos.y + "%";
          }
          pill.textContent = cue.label;
          cueWrap.appendChild(pill);
        }

        layer.appendChild(cueWrap);
      });
    }

    return layer;
  }

  function syncTimedOverlays(rootEl, sec) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".art-timed-cue").forEach(function (el) {
      const s = parseFloat(el.dataset.start || "0");
      const e = parseFloat(el.dataset.end || "999");
      el.classList.toggle("is-active", sec >= s && sec < e);
    });
    rootEl.querySelectorAll(".art-fx-layer[data-reveal-at]").forEach(function (el) {
      const r = parseFloat(el.dataset.revealAt || "0");
      const hasHide = el.dataset.hideAt !== undefined;
      if (hasHide) {
        const h = parseFloat(el.dataset.hideAt || "999");
        const active = sec >= r && sec < h;
        el.classList.toggle("is-emboss-active", active);
      } else {
        const shown = sec >= r;
        el.classList.toggle("is-awaiting-reveal", !shown);
        el.classList.toggle("is-revealed", shown);
      }
    });
    rootEl.querySelectorAll(".art-fx-layer.is-lockable-scan[data-lock-at]").forEach(function (el) {
      const l = parseFloat(el.dataset.lockAt || "999");
      el.classList.toggle("is-scan-locked", sec >= l);
    });
    rootEl.querySelectorAll(".art-fx-layer.is-cutout-sequence").forEach(function (seqLayer) {
      let anyActive = false;
      let activeMode = "";
      seqLayer.querySelectorAll(".fx-cutout-stage").forEach(function (st) {
        const s = parseFloat(st.dataset.start || "0");
        const e = parseFloat(st.dataset.end || "999");
        const active = sec >= s && sec < e;
        st.classList.toggle("is-active", active);
        if (active) {
          anyActive = true;
          activeMode = st.dataset.mode || "emboss";
          if (activeMode === "hand-hatch") {
            const span = Math.max(0.25, (e - s) - 0.15);
            const prog = Math.max(0, Math.min(1, (sec - s) / span));
            const revImg = st.querySelector(".fx-hatch-reveal-img");
            if (revImg) {
              const botClip = Math.max(0, (1 - prog) * 100);
              revImg.style.clipPath = "inset(0 0 " + botClip.toFixed(1) + "% 0)";
            }
            st.querySelectorAll(".fx-hatch-stroke").forEach(function (sp) {
              const t0 = parseFloat(sp.dataset.t0 || "0");
              const t1 = parseFloat(sp.dataset.t1 || "1");
              const p = Math.max(0, Math.min(1, (sec - t0) / Math.max(0.05, t1 - t0)));
              sp.style.opacity = p > 0.01 ? "1" : "0";
              sp.setAttribute("stroke-dashoffset", ((1 - p) * 100).toFixed(1));
            });
          } else if (activeMode === "hand-contour") {
            st.querySelectorAll(".fx-contour-stroke").forEach(function (sp) {
              const t0 = parseFloat(sp.dataset.t0 || "0");
              const t1 = parseFloat(sp.dataset.t1 || "1");
              const p = Math.max(0, Math.min(1, (sec - t0) / Math.max(0.05, t1 - t0)));
              sp.style.opacity = p > 0.01 ? "1" : "0";
              sp.setAttribute("stroke-dashoffset", ((1 - p) * 100).toFixed(1));
            });
          }
        }
      });
      seqLayer.classList.toggle("has-active-cutout", anyActive);
      seqLayer.classList.toggle("is-tone-active", anyActive && activeMode === "tone");
      seqLayer.classList.toggle("is-tint-active", anyActive && activeMode === "tint");
      seqLayer.classList.toggle("is-ink-active", anyActive && activeMode === "ink");
      seqLayer.classList.toggle("is-hatch-active", anyActive && activeMode === "hand-hatch");
      seqLayer.classList.toggle("is-contour-active", anyActive && activeMode === "hand-contour");
    });
  }

  function stripItalicMarkers(text) {
    return String(text || "").replace(/\*([^*]+)\*/g, "$1");
  }

  function appendFormattedCaption(el, text) {
    const str = String(text || "");
    const parts = str.split(/(\*[^*]+\*)/g);
    parts.forEach(function (part) {
      if (!part) return;
      if (part.length >= 2 && part.charAt(0) === "*" && part.charAt(part.length - 1) === "*") {
        const em = document.createElement("em");
        em.textContent = part.slice(1, -1);
        el.appendChild(em);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function layoutEqualRowGroup(cards, rowW, rowH, gap, centerVertically) {
    const items = cards.map(function (card) {
      const frame = card.querySelector(".art-frame.is-contain");
      const wrap = frame && frame.querySelector(".art-media-wrap");
      const img = wrap && wrap.querySelector("img.art-main-img");
      const cap = frame && frame.querySelector(".art-caption");
      const ar = (img && img.naturalWidth > 0 && img.naturalHeight > 0)
        ? (img.naturalWidth / img.naturalHeight)
        : 1.333;
      return { card: card, frame: frame, wrap: wrap, img: img, cap: cap, ar: ar };
    }).filter(function (it) { return Boolean(it.frame && it.wrap); });

    if (items.length < 2) return;

    const sumAr = items.reduce(function (acc, it) { return acc + it.ar; }, 0);
    const availW = Math.max(80, rowW - (items.length - 1) * gap - 2);
    const hasAnyCap = items.some(function (it) { return Boolean(it.cap); });

    // Pass 1: provisional widths so captions wrap accurately
    const hEst = Math.max(48, Math.min(hasAnyCap ? rowH * 0.78 : rowH, availW / sumAr));
    items.forEach(function (it) {
      const wEst = Math.max(48, Math.floor(hEst * it.ar));
      it.card.style.width = wEst + "px";
      it.wrap.style.width = wEst + "px";
      it.wrap.style.height = Math.floor(hEst) + "px";
      it.frame.style.marginTop = "0px";
    });

    function measureMaxCapH() {
      let m = 0;
      items.forEach(function (it) {
        if (!it.cap) return;
        const mt = parseFloat(global.getComputedStyle(it.cap).marginTop) || 0;
        const h = it.cap.offsetHeight + mt;
        if (h > m) m = h;
      });
      return m;
    }

    // Pass 2: exact shared height after measuring real wrapped caption heights
    let maxCapH = measureMaxCapH();
    let hPx = Math.max(48, Math.floor(Math.min(rowH - maxCapH - 2, availW / sumAr)));
    items.forEach(function (it) {
      const wPx = Math.max(48, Math.floor(hPx * it.ar));
      it.card.style.width = wPx + "px";
      it.wrap.style.width = wPx + "px";
      it.wrap.style.height = hPx + "px";
    });

    // Pass 3: tighten once more if narrower width pushed a caption onto an extra line
    const maxCapH2 = measureMaxCapH();
    if (hPx + maxCapH2 > rowH - 1) {
      hPx = Math.max(48, Math.floor(Math.min(rowH - maxCapH2 - 2, availW / sumAr)));
      items.forEach(function (it) {
        const wPx = Math.max(48, Math.floor(hPx * it.ar));
        it.card.style.width = wPx + "px";
        it.wrap.style.width = wPx + "px";
        it.wrap.style.height = hPx + "px";
      });
    }

    const finalCapH = measureMaxCapH();
    const topOffset = centerVertically ? Math.max(0, Math.floor((rowH - (hPx + finalCapH)) / 2)) : 0;
    items.forEach(function (it) {
      it.frame.style.marginTop = topOffset + "px";
    });
  }

  function setupEqualHeightRow(rowEl) {
    if (!rowEl) return;
    const directCards = Array.prototype.slice.call(rowEl.children).filter(function (el) {
      return el.classList && el.classList.contains("gallery-card") && el.querySelector(".art-frame.is-contain");
    });
    if (directCards.length < 2) return;

    const isColStack = rowEl.classList.contains("is-col-stack") && directCards.length === 4;
    const isTwoByTwo =
      !isColStack &&
      (rowEl.classList.contains("cols-2x2") || (rowEl.classList.contains("cols-4") && Boolean(rowEl.closest(".tabs-content-col")))) &&
      directCards.length === 4;

    let subrows = null;
    let stackCols = null;
    if (isColStack) {
      const leftCol = document.createElement("div");
      leftCol.className = "col-stack-col col-stack-left";
      leftCol.appendChild(directCards[0]);
      leftCol.appendChild(directCards[1]);

      const divider = document.createElement("div");
      divider.className = "col-stack-divider";
      divider.setAttribute("aria-hidden", "true");

      const rightCol = document.createElement("div");
      rightCol.className = "col-stack-col col-stack-right";
      rightCol.appendChild(directCards[2]);
      rightCol.appendChild(directCards[3]);

      rowEl.appendChild(leftCol);
      rowEl.appendChild(divider);
      rowEl.appendChild(rightCol);
      stackCols = { left: leftCol, right: rightCol };
    } else if (isTwoByTwo) {
      rowEl.classList.add("is-equal-2x2");
      subrows = [document.createElement("div"), document.createElement("div")];
      subrows[0].className = "gallery-subrow";
      subrows[1].className = "gallery-subrow";
      subrows[0].appendChild(directCards[0]);
      subrows[0].appendChild(directCards[1]);
      subrows[1].appendChild(directCards[2]);
      subrows[1].appendChild(directCards[3]);
      rowEl.appendChild(subrows[0]);
      rowEl.appendChild(subrows[1]);
    } else {
      rowEl.classList.add("is-equal-height");
    }

    let rafId = 0;
    let retryCount = 0;

    function runLayout() {
      rafId = 0;
      if (!rowEl.isConnected) return;
      const rowW = rowEl.clientWidth;
      const rowH = rowEl.clientHeight;
      if (rowW < 40 || rowH < 40) {
        if (retryCount < 10) {
          retryCount++;
          rafId = global.requestAnimationFrame(runLayout);
        }
        return;
      }
      retryCount = 0;

      if (isColStack && stackCols) {
        const cs = global.getComputedStyle(rowEl);
        const colGap = parseFloat(cs.columnGap) || Math.max(24, rowW * 0.036);
        const rowGap = parseFloat(global.getComputedStyle(stackCols.left).rowGap) || Math.max(10, rowH * 0.028);
        const items = directCards.map(function (card) {
          const frame = card.querySelector(".art-frame.is-contain");
          const wrap = frame && frame.querySelector(".art-media-wrap");
          const img = wrap && wrap.querySelector("img.art-main-img");
          const cap = frame && frame.querySelector(".art-caption");
          const ar = (img && img.naturalWidth > 0 && img.naturalHeight > 0)
            ? (img.naturalWidth / img.naturalHeight)
            : 1.0;
          return { card: card, frame: frame, wrap: wrap, img: img, cap: cap, ar: ar };
        });

        const availW = Math.max(180, rowW - colGap * 2 - 12);
        const maxLeftAr = Math.max(items[0].ar, items[1].ar);
        const maxRightAr = Math.max(items[2].ar, items[3].ar);
        const maxPairAr = maxLeftAr + maxRightAr;

        function applyStackHeight(hPx) {
          const leftMinW = Math.min(265, Math.floor(rowW * 0.30));
          const rightMinW = Math.min(310, Math.floor(rowW * 0.36));
          const leftCardW = Math.max(Math.floor(hPx * maxLeftAr), leftMinW);
          const rightCardW = Math.max(Math.floor(hPx * maxRightAr), rightMinW);
          items.forEach(function (it, idx) {
            const wImg = Math.max(48, Math.floor(hPx * it.ar));
            it.wrap.style.width = wImg + "px";
            it.wrap.style.height = hPx + "px";
            it.card.style.width = (idx < 2 ? leftCardW : rightCardW) + "px";
            it.card.style.minHeight = "";
            it.frame.style.marginTop = "0px";
          });
        }

        function measureCap(it) {
          if (!it.cap) return 0;
          const mt = parseFloat(global.getComputedStyle(it.cap).marginTop) || 0;
          return it.cap.offsetHeight + mt;
        }

        const hEst = Math.max(60, Math.floor(Math.min(((rowH - rowGap) / 2) * 0.78, availW / maxPairAr)));
        applyStackHeight(hEst);

        let r1Cap = Math.max(measureCap(items[0]), measureCap(items[2]));
        let r2Cap = Math.max(measureCap(items[1]), measureCap(items[3]));
        let hPx = Math.max(60, Math.floor(Math.min((rowH - rowGap - r1Cap - r2Cap - 4) / 2, availW / maxPairAr)));
        applyStackHeight(hPx);

        r1Cap = Math.max(measureCap(items[0]), measureCap(items[2]));
        r2Cap = Math.max(measureCap(items[1]), measureCap(items[3]));
        if (hPx * 2 + r1Cap + r2Cap + rowGap > rowH - 1) {
          hPx = Math.max(60, Math.floor(Math.min((rowH - rowGap - r1Cap - r2Cap - 4) / 2, availW / maxPairAr)));
          applyStackHeight(hPx);
          r1Cap = Math.max(measureCap(items[0]), measureCap(items[2]));
          r2Cap = Math.max(measureCap(items[1]), measureCap(items[3]));
        }

        const r1H = hPx + r1Cap;
        const r2H = hPx + r2Cap;
        items[0].card.style.minHeight = r1H + "px";
        items[2].card.style.minHeight = r1H + "px";
        items[1].card.style.minHeight = r2H + "px";
        items[3].card.style.minHeight = r2H + "px";
      } else if (isTwoByTwo && subrows) {
        const cs = global.getComputedStyle(rowEl);
        const rowGap = parseFloat(cs.rowGap) || Math.max(8, rowH * 0.024);
        const subGap = parseFloat(global.getComputedStyle(subrows[0]).columnGap) || Math.max(10, rowW * 0.018);
        const halfH = Math.max(60, (rowH - rowGap) / 2);
        layoutEqualRowGroup([directCards[0], directCards[1]], rowW, halfH, subGap, false);
        layoutEqualRowGroup([directCards[2], directCards[3]], rowW, halfH, subGap, false);
      } else {
        const cs = global.getComputedStyle(rowEl);
        const gap = parseFloat(cs.columnGap) || Math.max(12, rowW * 0.018);
        layoutEqualRowGroup(directCards, rowW, rowH, gap, true);
      }
    }

    function schedule() {
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = global.requestAnimationFrame(runLayout);
    }

    directCards.forEach(function (card) {
      const img = card.querySelector("img.art-main-img");
      if (img && !img.complete) {
        img.addEventListener("load", schedule);
      }
    });

    if (typeof global.ResizeObserver === "function") {
      const ro = new global.ResizeObserver(function () {
        if (!rowEl.isConnected) {
          ro.disconnect();
          return;
        }
        schedule();
      });
      ro.observe(rowEl);
    }

    schedule();
  }

  function getAltText(src, explicitAlt, fallbackCaption) {
    if (explicitAlt && String(explicitAlt).trim()) return String(explicitAlt).trim();
    const map = global.COURSE_CONFIG && global.COURSE_CONFIG.imageAlts;
    if (src && map && map[src]) return map[src];
    return fallbackCaption ? stripItalicMarkers(fallbackCaption).trim() : "";
  }

  /* Thin harmonious solid borders for white-paper sketches & drawing tools (zero gradient, zero shadow) */
  const SKETCH_BORDER_TONES = {
    "assets/images/s03_02_panel_1.webp": "#bfb8ad",
    "assets/images/s03_02_panel_2.webp": "#bfb8ad",
    "assets/images/s03_02_panel_3.webp": "#bfb8ad",
    "assets/images/s03_03_gozlem.webp": "#bfb8ad",
    "assets/images/s03_04_sahne.webp": "#bfb8ad",
    "assets/images/s03_04_c.webp": "#bdb8af",
    "assets/images/s03_04_a.webp": "#bdb8af",
    "assets/images/s03_04_b.webp": "#b8b4ad",
    "assets/images/pd_07_allers_sut_arabasi.webp": "#b5b9bd",
    "assets/images/s07_araclar.webp": "#b7bdc3",
    "assets/images/s07_arac_kursun.webp": "#b2bcc6",
    "assets/images/s07_arac_fuzen.webp": "#b6b8ba",
    "assets/images/s07_arac_sangin.webp": "#c6aaa0",
    "assets/images/s11_03_pazar.webp": "#b7bbbf",
    "assets/images/s11_03_park.webp": "#b7bbbf",
    "assets/images/s11_03_okul.webp": "#b7bbbf",
    "assets/images/s11_03_durak.webp": "#b7bbbf",
    "assets/images/s11_04_yontem_yanyana.webp": "#b7bbbf",
    "assets/images/s11_04_yontem_sol_cizgisel.webp": "#b7bbbf",
    "assets/images/s11_04_yontem_sag_tonal.webp": "#b7bbbf",
    "assets/images/s11_07_eskizler_6.webp": "#bbb6ad",
    "assets/images/s11_07_eskizler.webp": "#bbb6ad",
    "assets/images/s11_08_taslak_hafif.webp": "#b7bbbf",
    "assets/images/s11_09_ortusme_isaretli.webp": "#b7bbbf",
    "assets/images/s11_10_perspektif_isaretli.webp": "#b7bbbf",
    "assets/images/s11_11_kontur.webp": "#b7bbbf",
    "assets/images/s11_12_isik_isaretli.webp": "#b7bbbf",
    "assets/images/s11_13_odak_isaretli.webp": "#b7bbbf",
    "assets/images/s11_14_tonal.webp": "#b5b9bd",
    "assets/images/s11_15_tamamlanmis.webp": "#b5b9bd",
    "assets/images/s12_04_asamalar.webp": "#bfb8ad"
  };

  const TOOL_PADDED_IMAGES = {
    "assets/images/s07_arac_kursun.webp": true,
    "assets/images/s07_arac_fuzen.webp": true,
    "assets/images/s07_arac_sangin.webp": true
  };

  function createArtFrame(opts, ctx) {
    const hasCaption = Boolean(opts.showCaption && opts.caption);
    const plainCaption = stripItalicMarkers(opts.caption || "");
    const normBadge = (opts.badge || "").trim().toLowerCase();
    const normCap = plainCaption.trim().toLowerCase();
    const showBadge = Boolean(opts.badge && !(hasCaption && normBadge === normCap));
    const sketchTone = opts.borderColor || (opts.src && SKETCH_BORDER_TONES[opts.src]) || "";
    const isToolPadded = Boolean(opts.src && TOOL_PADDED_IMAGES[opts.src]);

    const frame = document.createElement("div");
    frame.className =
      "art-frame" +
      (opts.contain ? " is-contain" : "") +
      (hasCaption ? " has-caption" : "") +
      (opts.zoomable !== false ? " is-zoomable" : "") +
      (sketchTone ? " is-sketch-framed" : "") +
      (isToolPadded ? " is-tool-padded" : "");
    if (opts.extraClass) frame.classList.add(opts.extraClass);
    if (sketchTone) frame.style.setProperty("--sketch-border", sketchTone);

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "art-media-wrap";

    const img = document.createElement("img");
    img.className = "art-main-img";
    img.loading = "eager";
    img.decoding = "sync";
    img.src = opts.src;
    img.alt = getAltText(opts.src, opts.alt, plainCaption || opts.badge);
    img.draggable = false;
    if (opts.objectPosition) {
      img.style.objectPosition = opts.objectPosition;
    }

    if (opts.contain) {
      const syncAspect = function () {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ar = String(img.naturalWidth / img.naturalHeight);
          frame.style.setProperty("--img-ar", ar);
          mediaWrap.style.setProperty("--img-ar", ar);
        }
      };
      img.addEventListener("load", syncAspect);
      if (img.complete && img.naturalWidth > 0) syncAspect();
    }

    mediaWrap.appendChild(img);

    if (opts.overlay || (opts.timedHighlights && opts.timedHighlights.length)) {
      mediaWrap.appendChild(buildArtFxLayer(opts.overlay, opts.timedHighlights));
    }

    if (showBadge) {
      const badge = document.createElement("span");
      badge.className = "art-badge";
      badge.textContent = opts.badge;
      mediaWrap.appendChild(badge);
    }

    const sourceMap = global.COURSE_CONFIG && global.COURSE_CONFIG.imageSources;
    const sourceUrl = opts.noInfo ? "" : (opts.sourceUrl || (sourceMap && opts.src && sourceMap[opts.src]) || "");
    const creditText = opts.noInfo ? "" : opts.credit;

    if (sourceUrl || creditText) {
      const markerWrap = document.createElement("div");
      markerWrap.className = "info-marker-wrap";
      markerWrap.setAttribute("aria-hidden", "true");

      const label = document.createElement("div");
      label.className = "info-marker-label" + (sourceUrl ? " is-link" : "");
      label.setAttribute("aria-hidden", "true");
      label.addEventListener("click", function (e) {
        e.stopPropagation();
      });

      if (sourceUrl) {
        const link = document.createElement("a");
        link.className = "info-marker-link";
        link.href = sourceUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.tabIndex = -1;
        link.textContent = sourceUrl;
        link.addEventListener("click", function (e) {
          e.stopPropagation();
          if (ctx && ctx.pauseForExternalLink) ctx.pauseForExternalLink();
          else if (ctx && ctx.pause) ctx.pause();
        });
        label.appendChild(link);
        const accessSpan = document.createElement("span");
        accessSpan.className = "info-marker-access";
        accessSpan.textContent = " (Erişim Tarihi 25.12.2026)";
        label.appendChild(accessSpan);
      } else {
        label.textContent = creditText;
      }

      const infoBtn = document.createElement("button");
      infoBtn.type = "button";
      infoBtn.className = "info-marker-btn";
      infoBtn.tabIndex = -1;
      infoBtn.textContent = "i";
      infoBtn.setAttribute("aria-hidden", "true");
      infoBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = markerWrap.classList.toggle("is-open");
        label.setAttribute("aria-hidden", String(!open));
      });

      markerWrap.appendChild(label);
      markerWrap.appendChild(infoBtn);
      mediaWrap.appendChild(markerWrap);
    }

    if (opts.zoomable !== false && ctx && ctx.openLightbox) {
      mediaWrap.addEventListener("click", function () {
        ctx.openLightbox(opts.src, stripItalicMarkers(opts.caption || opts.credit || ""), img.alt);
      });
    }

    frame.appendChild(mediaWrap);

    if (hasCaption) {
      const cap = document.createElement("p");
      cap.className = opts.captionClass || "art-caption";
      appendFormattedCaption(cap, opts.caption);
      frame.appendChild(cap);
    }

    return frame;
  }

  function createImgButton(imgSrc, alt, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "img-action-btn";
    btn.setAttribute("aria-label", alt);
    btn.title = alt;
    btn.innerHTML = '<img src="' + imgSrc + '" alt="" aria-hidden="true" draggable="false" />';
    if (onClick) btn.addEventListener("click", onClick);
    return btn;
  }

  /* ========================================================================
     1. INTRO (Sahne 01 — Full-Bleed 16:9 Intro MP4 Video)
     Matches Articulate reference: edge-to-edge video, no banner, no Next/Prev,
     auto-advances directly to Sahne 02 (Öğrenecekleriniz) upon ending.
     ======================================================================== */
  function renderIntro(slide, host, ctx) {
    const d = slide.data || {};
    const wrap = document.createElement("div");
    wrap.className = "intro-video-scene";

    const video = document.createElement("video");
    video.id = "intro-stage-video";
    video.className = "intro-stage-video";
    video.src = slide.video || d.videoSrc || "";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.controls = false;
    video.setAttribute("aria-hidden", "true");

    const srHeading = document.createElement("h2");
    srHeading.className = "sr-only";
    srHeading.tabIndex = -1;
    srHeading.textContent = (d.title || "Çok Figürlü Kompozisyon Çizimi");

    const srDesc = document.createElement("p");
    srDesc.className = "sr-only";
    srDesc.textContent = "12. Sınıf Görsel Sanatlar dersi Çok Figürlü Kompozisyon Çizimi giriş videosu oynatılıyor. Video tamamlandığında Öğrenecekleriniz sayfasına otomatik geçiş yapılır.";

    const skipIntroBtn = document.createElement("button");
    skipIntroBtn.type = "button";
    skipIntroBtn.className = "sr-only sr-only-focusable intro-skip-btn";
    skipIntroBtn.textContent = "Öğrenecekleriniz sayfasına geç";
    skipIntroBtn.addEventListener("click", function () {
      if (ctx && ctx.advanceSlide) ctx.advanceSlide();
    });

    wrap.appendChild(srHeading);
    wrap.appendChild(srDesc);
    wrap.appendChild(skipIntroBtn);
    wrap.appendChild(video);
    host.appendChild(wrap);

    if (ctx && ctx.registerMediaElement) {
      ctx.registerMediaElement(video);
    }

    return {
      destroy: function () {
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (_) {}
      }
    };
  }

  /* ========================================================================
     2. ÖĞRENECEKLERİNİZ (Sahne 02 — Pixel-Exact Reference Articulate Layout)
     ======================================================================== */
  function renderObjectives(slide, host, ctx) {
    const d = slide.data;
    const stage = document.createElement("div");
    stage.className = "objectives-stage";

    const lead = document.createElement("p");
    lead.className = "objectives-lead";
    lead.textContent = d.lead;
    stage.appendChild(lead);

    const ul = document.createElement("ul");
    ul.className = "objectives-list";
    const itemEls = d.bullets.map(function (b) {
      const li = document.createElement("li");
      li.className = "objectives-item";
      li.innerHTML =
        '<img class="objectives-check-icon" src="assets/ui/12_secenek_DOGRU_100.webp" alt="" aria-hidden="true" draggable="false" />' +
        '<span class="objectives-item-text"></span>';
      li.querySelector(".objectives-item-text").textContent = b.text;
      ul.appendChild(li);
      return { el: li, revealAt: b.revealAt };
    });
    stage.appendChild(ul);

    const heroWrap = document.createElement("div");
    heroWrap.className = "objectives-hero-slot";
    const hero = createArtFrame({
      src: d.heroImage.src,
      alt: d.heroImage.alt,
      credit: d.heroImage.credit,
      extraClass: "objectives-hero-frame"
    }, ctx);
    heroWrap.appendChild(hero);
    stage.appendChild(heroWrap);

    const startBtn = createImgButton("assets/ui/buton12_baslamak_icin.webp", "Başlamak için tıklayınız", function () {
      ctx.advanceSlide();
    });
    startBtn.classList.add("objectives-start-btn");
    stage.appendChild(startBtn);

    host.appendChild(stage);

    return {
      onTimeUpdate: function (sec) {
        itemEls.forEach(function (item) {
          item.el.classList.toggle("is-revealed", sec >= item.revealAt);
        });
      }
    };
  }

  /* ========================================================================
     3 & 7. PURE TIMELINE GALLERY (Sahne 03 Hatırlatma & Sahne 07 Yöntem/Araçlar)
     Zero numbered section tabs — progresses smoothly along seekbar timeline!
     ======================================================================== */
  function renderTimelineGallery(slide, host, ctx) {
    const stages = slide.data.stages || [];
    let activeIdx = -1;
    let seqCardEls = [];
    let pulseCardEls = [];
    let swapStageEl = null;
    let swapAtTime = 0;

    const body = document.createElement("div");
    body.className = "scene-body timeline-story-body";

    const headerWrap = document.createElement("div");
    headerWrap.className = "timeline-story-head";
    const sub = document.createElement("h3");
    sub.className = "chapter-subtitle";
    const desc = document.createElement("p");
    desc.className = "chapter-desc";
    const chipsRow = document.createElement("div");
    chipsRow.className = "timeline-chips-row";
    headerWrap.appendChild(sub);
    headerWrap.appendChild(desc);
    headerWrap.appendChild(chipsRow);

    const stageSlot = document.createElement("div");
    stageSlot.className = "timeline-stage-slot";

    body.appendChild(headerWrap);
    body.appendChild(stageSlot);
    host.appendChild(body);

    function syncStageDynamics(sec) {
      if (seqCardEls.length) {
        seqCardEls.forEach(function (item) {
          item.el.classList.toggle("is-entered", sec >= item.revealAt);
        });
      }
      if (pulseCardEls.length) {
        pulseCardEls.forEach(function (item) {
          item.el.classList.toggle("is-spoken-pulse", sec >= item.start && sec < item.end);
        });
      }
      if (swapStageEl) {
        swapStageEl.classList.toggle("is-swapped", sec >= swapAtTime);
      }
      syncTimedOverlays(stageSlot, sec);
    }

    function showStage(idx, sec) {
      activeIdx = idx;
      seqCardEls = [];
      pulseCardEls = [];
      swapStageEl = null;
      swapAtTime = 0;
      const st = stages[idx];
      if (!st) return;

      const hasHeader = Boolean(st.subtitle || st.text || (st.chips && st.chips.length));
      headerWrap.hidden = !hasHeader;

      if (hasHeader) {
        headerWrap.classList.remove("is-animating");
        void headerWrap.offsetWidth;
        headerWrap.classList.add("is-animating");
      }

      sub.textContent = st.subtitle || "";
      sub.hidden = !st.subtitle;
      desc.textContent = st.text || "";
      desc.hidden = !st.text;

      chipsRow.innerHTML = "";
      if (st.chips && st.chips.length) {
        chipsRow.hidden = false;
        st.chips.forEach(function (label, ci) {
          const chip = document.createElement("span");
          chip.className = "timeline-info-chip";
          chip.style.setProperty("--delay", 80 + ci * 120 + "ms");
          chip.textContent = label;
          chipsRow.appendChild(chip);
        });
      } else {
        chipsRow.hidden = true;
      }

      stageSlot.innerHTML = "";

      if (st.mode === "compare-groups") {
        const split = document.createElement("div");
        split.className = "compare-groups-layout";

        [st.leftGroup, st.rightGroup].forEach(function (grp, gi) {
          const panel = document.createElement("div");
          panel.className = "compare-group-panel" + (gi === 1 ? " is-accent" : "");
          panel.style.setProperty("--delay", gi * 180 + "ms");

          const badge = document.createElement("div");
          badge.className = "compare-group-badge";
          badge.textContent = grp.badge;
          panel.appendChild(badge);

          const row = document.createElement("div");
          row.className = "gallery-row cols-" + Math.min(2, grp.images.length);
          grp.images.forEach(function (im) {
            const card = document.createElement("div");
            card.className = "gallery-card";
            card.appendChild(createArtFrame({ src: im.src, caption: im.caption, showCaption: Boolean(im.caption), credit: im.credit, contain: true }, ctx));
            row.appendChild(card);
          });
          panel.appendChild(row);
          split.appendChild(panel);
          setupEqualHeightRow(row);
        });

        stageSlot.appendChild(split);
      } else if (st.mode === "slide-sequence") {
        const imgs = st.images || [];
        const gallery = document.createElement("div");
        gallery.className =
          st.layout === "two-col-stack"
            ? "gallery-row cols-2x2 is-col-stack slide-seq-row"
            : "gallery-row cols-" + Math.min(4, Math.max(1, imgs.length)) + " slide-seq-row";
        imgs.forEach(function (im, ii) {
          const card = document.createElement("div");
          card.className = "gallery-card slide-seq-card";
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: Boolean(im.caption),
            credit: im.credit,
            contain: true
          }, ctx));
          gallery.appendChild(card);
          seqCardEls.push({ el: card, revealAt: typeof im.revealAt === "number" ? im.revealAt : ii * 1.8 });
        });
        stageSlot.appendChild(gallery);
        setupEqualHeightRow(gallery);
        syncStageDynamics(sec);
      } else if (st.mode === "swap-groups") {
        const sw = document.createElement("div");
        sw.className = "swap-stage" + (st.swapStyle === "slide" ? " is-slide-swap" : "");

        const layer1 = document.createElement("div");
        layer1.className = "swap-layer swap-layer-first";
        const firstImgs = st.firstImages || [];
        const g1 = document.createElement("div");
        g1.className = "gallery-row cols-" + Math.min(4, Math.max(1, firstImgs.length));
        firstImgs.forEach(function (im, ii) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.setProperty("--delay", ii * 120 + "ms");
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: Boolean(im.caption),
            credit: im.credit,
            overlay: im.overlay,
            timedHighlights: im.timedHighlights,
            contain: true
          }, ctx));
          g1.appendChild(card);
          if (typeof im.pulseStart === "number") {
            pulseCardEls.push({ el: card, start: im.pulseStart, end: im.pulseEnd || im.pulseStart + 1.4 });
          }
        });
        layer1.appendChild(g1);

        const layer2 = document.createElement("div");
        layer2.className = "swap-layer swap-layer-second";
        const secondImgs = st.secondImages || [];
        const g2 = document.createElement("div");
        g2.className = "gallery-row cols-" + Math.min(4, Math.max(1, secondImgs.length));
        secondImgs.forEach(function (im) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.animation = "none";
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: Boolean(im.caption),
            credit: im.credit,
            overlay: im.overlay,
            timedHighlights: im.timedHighlights,
            contain: true
          }, ctx));
          g2.appendChild(card);
        });
        layer2.appendChild(g2);

        sw.appendChild(layer1);
        sw.appendChild(layer2);
        stageSlot.appendChild(sw);
        setupEqualHeightRow(g1);
        setupEqualHeightRow(g2);

        swapStageEl = sw;
        swapAtTime = typeof st.swapAt === "number" ? st.swapAt : 10.0;
        syncStageDynamics(sec);
      } else {
        const imgs = st.images || [];
        const gallery = document.createElement("div");
        gallery.className =
          "gallery-row cols-" + Math.min(4, Math.max(1, imgs.length)) +
          (st.stageClass ? " " + st.stageClass : "");
        imgs.forEach(function (im, ii) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.setProperty("--delay", ii * 110 + "ms");
          card.appendChild(createArtFrame({
            src: im.src,
            badge: im.badge,
            caption: im.caption,
            showCaption: Boolean(im.caption),
            credit: im.credit,
            noInfo: Boolean(im.noInfo),
            overlay: im.overlay,
            timedHighlights: im.timedHighlights,
            contain: true
          }, ctx));
          gallery.appendChild(card);
          if (typeof im.pulseStart === "number") {
            pulseCardEls.push({ el: card, start: im.pulseStart, end: im.pulseEnd || im.pulseStart + 1.4 });
          }
        });
        stageSlot.appendChild(gallery);
        setupEqualHeightRow(gallery);
        syncStageDynamics(sec);
      }
    }

    showStage(0, 0);

    return {
      onTimeUpdate: function (sec) {
        let target = 0;
        for (let i = 0; i < stages.length; i++) {
          if (sec >= stages[i].startTime) target = i;
        }
        if (target !== activeIdx) showStage(target, sec);
        else syncStageDynamics(sec);
      }
    };
  }

  /* ========================================================================
     4. VISUAL QUIZ (Sahne 04: Ön Değerlendirme — Always resets on revisit)
     ======================================================================== */
  function renderQuiz(slide, host, ctx) {
    const questions = slide.data.questions;
    const unlockAt = typeof slide.data.unlockAt === "number" ? slide.data.unlockAt : 0;
    let quizUnlocked = unlockAt <= 0;
    let qIdx = 0;
    let selectedOpt = null;
    let solvedCurrent = false;
    let currentOptList = null;
    let currentOptBtns = [];

    const body = document.createElement("div");
    body.className = "scene-body";
    host.appendChild(body);

    function syncQuizLock() {
      if (currentOptList) {
        currentOptList.classList.toggle("is-intro-locked", !quizUnlocked);
      }
      currentOptBtns.forEach(function (b) {
        b.disabled = !quizUnlocked;
        b.setAttribute("aria-disabled", String(!quizUnlocked));
        b.classList.toggle("is-intro-locked", !quizUnlocked);
      });
    }

    function drawQuestion() {
      const q = questions[qIdx];
      selectedOpt = null;
      solvedCurrent = false;
      body.innerHTML = "";

      const layout = document.createElement("div");
      layout.className = "quiz-layout";

      const left = document.createElement("div");
      left.className = "quiz-visual-col";
      left.appendChild(createArtFrame({ src: q.image.src, caption: q.image.caption, showCaption: true, credit: q.image.credit, contain: true }, ctx));

      const right = document.createElement("div");
      right.className = "quiz-q-col";

      const topPart = document.createElement("div");
      const badge = document.createElement("span");
      badge.className = "quiz-step-badge";
      badge.textContent = "Soru " + (qIdx + 1) + " / " + questions.length;

      const prompt = document.createElement("p");
      prompt.className = "quiz-prompt";
      prompt.tabIndex = -1;
      prompt.textContent = q.prompt;

      const optList = document.createElement("div");
      optList.className = "quiz-options";
      optList.setAttribute("role", "radiogroup");
      optList.setAttribute("aria-label", "Soru " + (qIdx + 1) + " seçenekleri");

      const optBtns = q.options.map(function (opt) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", "false");
        btn.dataset.optId = opt.id;
        const glyphPath = QUIZ_LETTER_PATHS[opt.id];
        btn.innerHTML =
          '<span class="quiz-opt-letter" aria-hidden="true">' +
            '<svg viewBox="0 0 36 36" focusable="false" aria-hidden="true">' +
              '<circle class="quiz-opt-circle" cx="18" cy="18" r="16.2"></circle>' +
              (glyphPath
                ? '<path class="quiz-opt-glyph" fill-rule="evenodd" d="' + glyphPath + '"></path>'
                : '<text class="quiz-opt-glyph" x="18" y="18" text-anchor="middle" dominant-baseline="central">' + opt.id + "</text>") +
            "</svg>" +
          "</span><span></span>";
        btn.querySelector("span:last-child").textContent = opt.text;
        btn.setAttribute("aria-label", opt.id + " seçeneği: " + opt.text);
        btn.addEventListener("click", function () {
          if (!quizUnlocked || solvedCurrent) return;
          selectedOpt = opt.id;
          optBtns.forEach(function (b) {
            const isSel = b.dataset.optId === opt.id;
            b.classList.remove("is-wrong");
            b.classList.toggle("is-selected", isSel);
            b.setAttribute("aria-checked", String(isSel));
          });
          checkBtn.disabled = false;
        });
        optList.appendChild(btn);
        return btn;
      });

      topPart.appendChild(badge);
      topPart.appendChild(prompt);
      topPart.appendChild(optList);

      const footer = document.createElement("div");
      footer.className = "quiz-footer";

      const feedback = document.createElement("div");
      feedback.className = "quiz-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
      feedback.hidden = true;

      const btnSlot = document.createElement("div");

      const checkBtn = createImgButton("assets/ui/buton12_kontrol_et.webp", "Kontrol Et", function () {
        if (!quizUnlocked || !selectedOpt || solvedCurrent) return;
        const chosenBtn = optBtns.find(function (b) { return b.dataset.optId === selectedOpt; });
        if (selectedOpt === q.correct) {
          solvedCurrent = true;
          chosenBtn.classList.remove("is-selected");
          chosenBtn.classList.add("is-correct");
          feedback.hidden = false;
          feedback.className = "quiz-feedback is-ok";
          feedback.textContent = q.feedbackCorrect;
          ctx.playSfx("correct");
          const r = chosenBtn.getBoundingClientRect();
          ctx.spawnParticles(r.left + r.width / 2, r.top + r.height / 2, "#1e6b66", 12);

          btnSlot.innerHTML = "";
          if (qIdx < questions.length - 1) {
            const nextQBtn = createImgButton("assets/ui/buton12_devam_et.webp", "Sonraki Soru", function () {
              qIdx++;
              drawQuestion();
              const np = body.querySelector(".quiz-prompt");
              if (np) try { np.focus(); } catch (_) {}
            });
            btnSlot.appendChild(nextQBtn);
            try { nextQBtn.focus(); } catch (_) {}
          } else {
            ctx.markSlideComplete(slide.id);
            ctx.playSfx("complete");
            const contBtn = createImgButton("assets/ui/buton12_devam_et.webp", "Devam Et", function () {
              ctx.advanceSlide();
            });
            btnSlot.appendChild(contBtn);
            try { contBtn.focus(); } catch (_) {}
          }
        } else {
          chosenBtn.classList.add("is-wrong");
          feedback.hidden = false;
          feedback.className = "quiz-feedback is-err";
          feedback.textContent = q.feedbackWrong;
          ctx.playSfx("wrong");
        }
      });
      checkBtn.disabled = true;
      btnSlot.appendChild(checkBtn);

      footer.appendChild(feedback);
      footer.appendChild(btnSlot);

      right.appendChild(topPart);
      right.appendChild(footer);

      layout.appendChild(left);
      layout.appendChild(right);
      body.appendChild(layout);

      currentOptList = optList;
      currentOptBtns = optBtns;
      syncQuizLock();
    }

    drawQuestion();
    return {
      onTimeUpdate: function (sec) {
        if (unlockAt <= 0) return;
        const shouldUnlock = sec >= unlockAt;
        if (shouldUnlock && !quizUnlocked) {
          quizUnlocked = true;
          syncQuizLock();
        } else if (!shouldUnlock && quizUnlocked && qIdx === 0 && !selectedOpt && !solvedCurrent && sec < 0.35) {
          quizUnlocked = false;
          syncQuizLock();
        }
      }
    };
  }

  /* ========================================================================
     5. REFLECTION GALLERY (Sahne 05: Bağlantı Kurma — 3-Phase Timeline Sync)
     Phase 0 (0-20.5s): 4 daily-life scenes appear sequentially as named
     Phase 1 (20.5-33.8s): "Ufaklıklar!" enters, then slides out sideways at
       24.8s as the first 4 reference photos enter one-by-one side-by-side
     Phase 2 (33.8s+): Remaining 2 reference photos side-by-side + 3 questions
     ======================================================================== */
  function renderReflection(slide, host, ctx) {
    const d = slide.data;
    let activePhase = -1;
    let dailyStageEl = null;
    let dailyCardEls = [];
    let detailCueEls = [];
    let obsHeroWrap = null;
    let obsRowEl = null;
    let obsCardEls = [];

    const body = document.createElement("div");
    body.className = "scene-body";
    host.appendChild(body);

    function renderPhase0(sec) {
      body.innerHTML = "";
      dailyStageEl = null;
      dailyCardEls = [];
      detailCueEls = [];
      obsHeroWrap = null;
      obsRowEl = null;
      obsCardEls = [];

      const stage = document.createElement("div");
      stage.className = "daily-phase-stage";
      dailyStageEl = stage;

      const grid = document.createElement("div");
      grid.className = "gallery-row cols-4 daily-reveal-grid";

      (d.dailyScenes || []).forEach(function (sc) {
        const card = document.createElement("div");
        card.className = "gallery-card daily-reveal-card";
        card.appendChild(createArtFrame({ src: sc.src, caption: sc.label, showCaption: Boolean(sc.label), credit: sc.credit, objectPosition: sc.objectPosition }, ctx));
        if (sc.cutoutSrc) {
          const mediaWrap = card.querySelector(".art-media-wrap");
          if (mediaWrap) {
            const dim = document.createElement("div");
            dim.className = "daily-relief-dim";
            dim.setAttribute("aria-hidden", "true");
            const cut = document.createElement("img");
            cut.className = "daily-relief-cutout";
            cut.src = sc.cutoutSrc;
            cut.alt = "";
            cut.setAttribute("aria-hidden", "true");
            cut.draggable = false;
            if (sc.objectPosition) cut.style.objectPosition = sc.objectPosition;
            if (sc.reliefOrigin) cut.style.transformOrigin = sc.reliefOrigin;
            mediaWrap.appendChild(dim);
            mediaWrap.appendChild(cut);
          }
        }
        grid.appendChild(card);
        dailyCardEls.push({ el: card, revealAt: sc.revealAt });
      });

      stage.appendChild(grid);

      if (d.dailyDetailCues && d.dailyDetailCues.length) {
        const hasPopups = d.dailyDetailCues.some(function (c) { return Boolean(c.src); });
        const detLayer = hasPopups ? document.createElement("div") : null;
        if (detLayer) detLayer.className = "daily-detail-layer";
        d.dailyDetailCues.forEach(function (cue) {
          if (typeof cue.cardIdx === "number" && dailyCardEls[cue.cardIdx]) {
            const targetCard = dailyCardEls[cue.cardIdx].el;
            let tag = null;
            if (cue.label) {
              const mediaWrap = targetCard.querySelector(".art-media-wrap");
              tag = document.createElement("span");
              tag.className = "daily-card-cue-tag";
              tag.textContent = cue.label;
              if (mediaWrap) mediaWrap.appendChild(tag);
            }
            detailCueEls.push({ cardEl: targetCard, tagEl: tag, start: cue.start, end: cue.end });
          } else if (cue.src && detLayer) {
            const pop = document.createElement("div");
            pop.className = "daily-detail-pop";
            pop.style.left = (cue.leftPct || 50) + "%";
            const cueAlt = getAltText(cue.src, cue.alt, cue.label);
            pop.innerHTML =
              '<img src="' + cue.src + '" alt="" draggable="false" />' +
              '<span class="daily-detail-tag"></span>';
            pop.querySelector("img").alt = cueAlt;
            pop.querySelector(".daily-detail-tag").textContent = cue.label;
            detLayer.appendChild(pop);
            detailCueEls.push({ el: pop, start: cue.start, end: cue.end });
          }
        });
        if (detLayer) stage.appendChild(detLayer);
      }

      body.appendChild(stage);
      syncDailyCards(sec);
    }

    function syncDailyCards(sec) {
      dailyCardEls.forEach(function (item) {
        item.el.classList.toggle("is-revealed", sec >= item.revealAt);
      });
      let anyDetailActive = false;
      detailCueEls.forEach(function (item) {
        const active = sec >= item.start && sec < item.end;
        if (item.cardEl) {
          item.cardEl.classList.toggle("is-cue-focused", active);
          if (item.tagEl) item.tagEl.classList.toggle("is-active", active);
        } else if (item.el) {
          item.el.classList.toggle("is-active", active);
        }
        if (active) anyDetailActive = true;
      });
      if (dailyStageEl) {
        dailyStageEl.classList.toggle("has-active-detail", anyDetailActive);
      }
    }

    function renderPhase1(sec) {
      body.innerHTML = "";
      dailyCardEls = [];
      detailCueEls = [];
      obsCardEls = [];

      const stage = document.createElement("div");
      stage.className = "obs-stage";

      // Layer A: Color reference photo + Charles Émile Jacque "Ufaklıklar!" — slides out sideways at observationExitAt
      obsHeroWrap = document.createElement("div");
      obsHeroWrap.className = "obs-hero-wrap";
      let heroPairRow = null;

      if (d.observationPair && d.observationPair.length) {
        heroPairRow = document.createElement("div");
        heroPairRow.className = "gallery-row cols-" + Math.min(2, d.observationPair.length) + " obs-hero-pair";
        d.observationPair.forEach(function (item, idx) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.setProperty("--delay", idx * 140 + "ms");
          card.appendChild(createArtFrame({ src: item.src, caption: item.label, showCaption: Boolean(item.label), credit: item.credit, contain: true }, ctx));
          heroPairRow.appendChild(card);
        });
        obsHeroWrap.appendChild(heroPairRow);
      } else if (d.observationArt) {
        const obs = d.observationArt;
        const heroCard = document.createElement("div");
        heroCard.className = "gallery-card obs-hero-card";
        heroCard.appendChild(createArtFrame({ src: obs.src, caption: obs.label, showCaption: Boolean(obs.label), credit: obs.credit, contain: true }, ctx));
        obsHeroWrap.appendChild(heroCard);
      }

      // Layer B: First 4 photos from "eksik olan görseller" entering sequentially side-by-side (vertical oval cards)
      obsRowEl = document.createElement("div");
      obsRowEl.className = "gallery-row cols-4 obs-seq-row";
      (d.obsRowImages || []).forEach(function (im) {
        const card = document.createElement("div");
        card.className = "gallery-card obs-seq-card";
        card.appendChild(createArtFrame({ src: im.src, caption: im.label, showCaption: Boolean(im.label), credit: im.credit }, ctx));
        obsRowEl.appendChild(card);
        obsCardEls.push({ el: card, revealAt: im.revealAt });
      });

      stage.appendChild(obsHeroWrap);
      stage.appendChild(obsRowEl);
      body.appendChild(stage);
      if (heroPairRow) setupEqualHeightRow(heroPairRow);
      syncPhase1(sec);
    }

    function syncPhase1(sec) {
      const exitAt = typeof d.observationExitAt === "number" ? d.observationExitAt : 24.8;
      const exited = sec >= exitAt;
      if (obsHeroWrap) obsHeroWrap.classList.toggle("is-sliding-out", exited);
      if (obsRowEl) obsRowEl.classList.toggle("is-active", exited);
      obsCardEls.forEach(function (item) {
        item.el.classList.toggle("is-entered", sec >= item.revealAt);
      });
    }

    function renderPhase2() {
      body.innerHTML = "";
      dailyCardEls = [];
      detailCueEls = [];
      obsHeroWrap = null;
      obsRowEl = null;
      obsCardEls = [];

      const wrap = document.createElement("div");
      wrap.className = "review-two-layout";

      const imgRow = document.createElement("div");
      imgRow.className = "gallery-row cols-2 review-two-row";
      (d.reviewImages || []).forEach(function (item, idx) {
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.style.setProperty("--delay", idx * 140 + "ms");
        card.appendChild(createArtFrame({ src: item.src, caption: item.label, showCaption: Boolean(item.label), credit: item.credit, contain: true }, ctx));
        imgRow.appendChild(card);
      });

      const qRow = document.createElement("div");
      qRow.className = "review-questions-row";
      d.questions.forEach(function (item, qi) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "reflect-card review-q-card";
        card.setAttribute("aria-expanded", "false");
        card.style.setProperty("--delay", 100 + qi * 90 + "ms");
        card.innerHTML =
          '<div class="reflect-q"><span></span><span aria-hidden="true">+</span></div>' +
          '<div class="reflect-tip" hidden aria-live="polite"></div>';
        card.querySelector(".reflect-q span:first-child").textContent = item.q;
        card.querySelector(".reflect-tip").textContent = item.tip;
        card.addEventListener("click", function () {
          const open = card.classList.toggle("is-open");
          card.setAttribute("aria-expanded", String(open));
          card.querySelector(".reflect-tip").hidden = !open;
          card.querySelector(".reflect-q span:last-child").textContent = open ? "−" : "+";
        });
        qRow.appendChild(card);
      });

      wrap.appendChild(imgRow);
      wrap.appendChild(qRow);
      body.appendChild(wrap);
      setupEqualHeightRow(imgRow);
    }

    function applyPhase(sec) {
      let targetPhase = 0;
      if (sec >= d.questionsAt) targetPhase = 2;
      else if (sec >= d.observationAt) targetPhase = 1;

      if (targetPhase !== activePhase) {
        activePhase = targetPhase;
        if (activePhase === 0) renderPhase0(sec);
        else if (activePhase === 1) renderPhase1(sec);
        else renderPhase2();
      } else if (activePhase === 0) {
        syncDailyCards(sec);
      } else if (activePhase === 1) {
        syncPhase1(sec);
      }
    }

    applyPhase(0);
    return {
      onTimeUpdate: applyPhase
    };
  }

  /* ========================================================================
     6. MASTERPIECES (Sahne 06: Çok Figürlü Kompozisyon — Pure Timeline Sync)
     ======================================================================== */
  function renderMasterpieces(slide, host, ctx) {
    const d = slide.data;
    let activeArtIdx = -1;

    const body = document.createElement("div");
    body.className = "scene-body timeline-story-body";

    if (d.eyTitle) {
      const head = document.createElement("div");
      head.className = "timeline-story-head is-animating";
      const h3 = document.createElement("h3");
      h3.className = "chapter-subtitle ey-heading";
      h3.textContent = d.eyTitle;
      head.appendChild(h3);
      body.appendChild(head);
    }

    const mainSlot = document.createElement("div");
    mainSlot.className = "master-single-stage";

    function selectArt(idx, sec) {
      activeArtIdx = idx;
      const art = d.artworks[idx];
      mainSlot.innerHTML = "";
      const f = createArtFrame({
        src: art.src,
        caption: art.caption || (art.artist + ", *" + art.title + "*"),
        showCaption: true,
        credit: art.credit,
        overlay: art.overlay,
        timedHighlights: art.timedHighlights,
        contain: true,
        extraClass: "master-art-animate"
      }, ctx);
      f.style.width = "100%";
      f.style.height = "100%";
      mainSlot.appendChild(f);
      syncTimedOverlays(mainSlot, sec || 0);
    }

    body.appendChild(mainSlot);
    host.appendChild(body);

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < d.artworks.length; i++) {
        if (sec >= d.artworks[i].startTime) t = i;
      }
      if (t !== activeArtIdx) selectArt(t, sec);
      else syncTimedOverlays(mainSlot, sec);
    }

    syncTime(0);
    return {
      onTimeUpdate: syncTime
    };
  }

  /* ========================================================================
     8 & 9. TABS GALLERY (Sahne 08 İlkeler & Sahne 09 Derinlik)
     Clickable unnumbered headings per scenario ("başlıklara tıklayınız"),
     bidirectionally synced with narration timeline!
     Supports both top pill bar and left vertical sidebar (`layout: "left-sidebar"`).
     ======================================================================== */
  function renderTabsGallery(slide, host, ctx) {
    const tabs = slide.data.tabs;
    const layoutMode = slide.data && slide.data.layout;
    const isInteractiveHub = layoutMode === "interactive-hub";
    const isLeftSidebar = layoutMode === "left-sidebar";
    let activeIdx = -1;

    const body = document.createElement("div");
    body.className = "scene-body";

    /* ---------- USER-CONTROLLED INTERACTIVE HUB MODE (Sahne 08 & 09) ---------- */
    if (isInteractiveHub) {
      const introEnd = typeof slide.data.introEndTime === "number" ? slide.data.introEndTime : 8.2;
      const unlockAt = typeof slide.data.buttonsUnlockAt === "number" ? slide.data.buttonsUnlockAt : introEnd;
      let viewMode = "menu";
      let activePhaseIdx = -1;
      let introAutoPaused = false;
      let hubUnlocked = false;
      const visitedTopics = {};

      const hubWrap = document.createElement("div");
      hubWrap.className = "principles-hub";

      if (slide.data.hubPrompt) {
        const promptEl = document.createElement("p");
        promptEl.className = "principles-hub-prompt";
        promptEl.textContent = slide.data.hubPrompt;
        hubWrap.appendChild(promptEl);
      }

      const grid = document.createElement("div");
      grid.className = "principles-hub-grid" + (tabs.length <= 3 ? " is-single-row" : "");
      grid.setAttribute("role", "group");
      grid.setAttribute("aria-label", slide.bannerTitle || "Kompozisyon İlkeleri");

      function getHubBtnAriaLabel(tab, done) {
        return (done ? "Tıklandı, " : "Tıklayınız, ") + tab.title + " ilkesi";
      }

      const hubBtns = tabs.map(function (t, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hub-principle-btn";
        btn.style.setProperty("--delay", (60 + idx * 75) + "ms");
        btn.setAttribute("aria-label", getHubBtnAriaLabel(t, false));
        btn.innerHTML =
          '<span class="hub-btn-icon" aria-hidden="true">' + (PRINCIPLE_ICONS[t.icon] || "") + "</span>" +
          '<span class="hub-btn-title"></span>' +
          '<img class="hub-btn-check" src="assets/ui/12_secenek_DOGRU_100.webp" alt="" aria-hidden="true" hidden />';
        btn.querySelector(".hub-btn-title").textContent = t.title;
        btn.addEventListener("click", function () {
          if (!hubUnlocked) return;
          openTopic(idx, true);
        });
        grid.appendChild(btn);
        return btn;
      });
      hubWrap.appendChild(grid);

      function setHubUnlocked(val) {
        hubUnlocked = Boolean(val);
        hubBtns.forEach(function (b) {
          b.disabled = !hubUnlocked;
          b.classList.toggle("is-intro-locked", !hubUnlocked);
          b.setAttribute("aria-disabled", String(!hubUnlocked));
        });
      }
      setHubUnlocked(false);

      // Full-stage Topic View (buttons hidden while active)
      const topicWrap = document.createElement("div");
      topicWrap.className = "principles-topic-stage";
      topicWrap.hidden = true;

      const topicTopBar = document.createElement("div");
      topicTopBar.className = "principles-topic-bar";

      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "hub-back-btn";
      backBtn.setAttribute("aria-label", "İlkelere Dön");
      backBtn.title = "İlkelere Dön";
      backBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<line x1="19" y1="12" x2="5" y2="12"></line>' +
          '<polyline points="12 19 5 12 12 5"></polyline>' +
        "</svg>";
      backBtn.addEventListener("click", function () {
        showMenu(true);
      });

      const topicTitleEl = document.createElement("h3");
      topicTitleEl.className = "principles-topic-title";

      topicTopBar.appendChild(backBtn);
      topicTopBar.appendChild(topicTitleEl);

      const gallery = document.createElement("div");
      gallery.className = "gallery-row";

      topicWrap.appendChild(topicTopBar);
      topicWrap.appendChild(gallery);

      body.appendChild(hubWrap);
      body.appendChild(topicWrap);
      host.appendChild(body);

      // Scope initial menu seekbar to ONLY the intro prompt (0 -> introEnd)
      if (ctx.setSegmentWindow) {
        ctx.setSegmentWindow(0, introEnd);
      }

      function updateVisitedBadges() {
        tabs.forEach(function (t, i) {
          const done = Boolean(visitedTopics[t.id]);
          hubBtns[i].classList.toggle("is-visited", done);
          hubBtns[i].setAttribute("aria-label", getHubBtnAriaLabel(t, done));
          const chk = hubBtns[i].querySelector(".hub-btn-check");
          if (chk) chk.hidden = !done;
        });
      }

      function renderArtworksIntoGallery(artworks, sec) {
        gallery.className = "gallery-row cols-" + Math.min(4, Math.max(1, artworks.length));
        gallery.innerHTML = "";
        artworks.forEach(function (art, ai) {
          const card = document.createElement("div");
          card.className = "gallery-card";
          card.style.setProperty("--delay", ai * 110 + "ms");
          card.appendChild(createArtFrame({
            src: art.src,
            badge: art.badge,
            caption: art.caption,
            showCaption: Boolean(art.caption),
            credit: art.credit,
            overlay: art.overlay,
            timedHighlights: art.timedHighlights,
            contain: true
          }, ctx));
          gallery.appendChild(card);
        });
        setupEqualHeightRow(gallery);
        syncTimedOverlays(gallery, sec);
      }

      function resolvePhaseIndex(tab, sec) {
        if (!tab.phases || !tab.phases.length) return -1;
        let p = 0;
        for (let i = 0; i < tab.phases.length; i++) {
          if (sec >= tab.phases[i].startTime) p = i;
        }
        return p;
      }

      function openTopic(idx, shouldSeekAndPlay, customSec) {
        const t = tabs[idx];
        if (!t) return;
        viewMode = "topic";
        activeIdx = idx;
        visitedTopics[t.id] = true;
        updateVisitedBadges();

        hubWrap.hidden = true;
        topicWrap.hidden = false;
        topicTitleEl.textContent = t.title;
        topicTitleEl.tabIndex = -1;
        try { topicTitleEl.focus({ preventScroll: true }); } catch (_) {}

        const segEnd = typeof t.endTime === "number" ? t.endTime : (slide.duration || 85);
        if (ctx.setSegmentWindow) {
          ctx.setSegmentWindow(t.startTime, segEnd);
        }

        const targetSec = typeof customSec === "number" ? customSec : t.startTime;
        if (t.phases && t.phases.length) {
          activePhaseIdx = resolvePhaseIndex(t, targetSec);
          renderArtworksIntoGallery(t.phases[activePhaseIdx].artworks, targetSec);
        } else {
          activePhaseIdx = -1;
          renderArtworksIntoGallery(t.artworks || [], targetSec);
        }

        if (shouldSeekAndPlay && ctx.seekTo) {
          ctx.seekTo(targetSec);
        }
      }

      function showMenu(shouldPause) {
        const prevIdx = activeIdx;
        viewMode = "menu";
        activeIdx = -1;
        activePhaseIdx = -1;
        topicWrap.hidden = true;
        hubWrap.hidden = false;
        updateVisitedBadges();
        if (shouldPause && ctx.pause) ctx.pause();
        if (ctx.setSegmentWindow) ctx.setSegmentWindow(0, introEnd);
        if (ctx.seekOnly) ctx.seekOnly(introEnd);
        if (ctx.announce) ctx.announce((slide.bannerTitle || "Başlıklar") + " bölümüne dönüldü.");
        const targetBtn = (prevIdx >= 0 && hubBtns[prevIdx]) ? hubBtns[prevIdx] : hubBtns[0];
        if (targetBtn && !targetBtn.disabled) {
          setTimeout(function () { try { targetBtn.focus({ preventScroll: true }); } catch (_) {} }, 30);
        }
      }

      return {
        onTimeUpdate: function (sec) {
          if (viewMode === "menu") {
            if (sec >= unlockAt && !hubUnlocked) {
              setHubUnlocked(true);
              if (ctx.announce) ctx.announce("Başlık düğmeleri etkinleşti. İncelemek istediğiniz başlığa tıklayabilirsiniz.");
            } else if (sec < 0.35 && hubUnlocked && Object.keys(visitedTopics).length === 0) {
              setHubUnlocked(false);
            }
            if (sec < introEnd - 0.6) {
              introAutoPaused = false;
              return;
            }
            if (!introAutoPaused && sec >= introEnd - 0.04) {
              introAutoPaused = true;
              if (ctx.pause) ctx.pause();
              return;
            }
            return;
          }

          // viewMode === "topic"
          const t = tabs[activeIdx];
          if (!t) return;

          // When this topic's narration finishes, pause and bring back the 5 buttons!
          if (typeof t.endTime === "number" && sec >= t.endTime - 0.05) {
            showMenu(true);
            return;
          }

          if (t.phases && t.phases.length) {
            const pIdx = resolvePhaseIndex(t, sec);
            if (pIdx !== activePhaseIdx) {
              activePhaseIdx = pIdx;
              renderArtworksIntoGallery(t.phases[activePhaseIdx].artworks, sec);
              return;
            }
          }
          syncTimedOverlays(gallery, sec);
        }
      };
    }

    const tabBar = document.createElement("div");
    tabBar.className = isLeftSidebar ? "tabs-sidebar-col" : "chapter-tabs";
    tabBar.setAttribute("role", "tablist");
    tabBar.setAttribute("aria-label", slide.bannerTitle || "Konu başlıkları");
    if (isLeftSidebar) tabBar.setAttribute("aria-orientation", "vertical");

    const desc = document.createElement("p");
    desc.className = "chapter-desc";

    const gallery = document.createElement("div");
    gallery.setAttribute("role", "tabpanel");

    const tabBtns = tabs.map(function (t, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isLeftSidebar ? "tabs-side-btn" : "chapter-pill";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      if (isLeftSidebar) {
        btn.innerHTML = '<span class="tabs-side-label"></span><span class="tabs-side-arrow" aria-hidden="true">›</span>';
        btn.querySelector(".tabs-side-label").textContent = t.title;
      } else {
        btn.textContent = t.title;
      }
      btn.addEventListener("click", function () {
        const targetSec = typeof t.startTime === "number" ? t.startTime + 0.05 : 0;
        selectTab(idx, targetSec);
        if (ctx.seekTo && typeof t.startTime === "number") ctx.seekTo(targetSec);
      });
      btn.addEventListener("keydown", function (e) {
        let nextIdx = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          tabBtns[nextIdx].focus();
          tabBtns[nextIdx].click();
        }
      });
      tabBar.appendChild(btn);
      return btn;
    });

    if (isLeftSidebar) {
      const layout = document.createElement("div");
      layout.className = "tabs-sidebar-layout";
      const contentCol = document.createElement("div");
      contentCol.className = "tabs-content-col";
      contentCol.appendChild(desc);
      contentCol.appendChild(gallery);
      layout.appendChild(tabBar);
      layout.appendChild(contentCol);
      body.appendChild(layout);
    } else {
      body.appendChild(tabBar);
      body.appendChild(desc);
      body.appendChild(gallery);
    }
    host.appendChild(body);

    function selectTab(idx, sec) {
      activeIdx = idx;
      const t = tabs[idx];
      tabBtns.forEach(function (b, i) {
        b.classList.toggle("is-active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
      });
      gallery.setAttribute("aria-label", t.title + " örnek görselleri");
      desc.textContent = t.desc || "";
      desc.hidden = !t.desc;
      gallery.className = "gallery-row cols-" + Math.min(4, t.artworks.length);
      gallery.innerHTML = "";
      t.artworks.forEach(function (art, ai) {
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.style.setProperty("--delay", ai * 100 + "ms");
        card.appendChild(createArtFrame({
          src: art.src,
          badge: art.badge,
          caption: art.caption,
          showCaption: Boolean(art.caption),
          credit: art.credit,
          overlay: art.overlay,
          timedHighlights: art.timedHighlights,
          contain: true
        }, ctx));
        gallery.appendChild(card);
      });
      setupEqualHeightRow(gallery);
      syncTimedOverlays(gallery, typeof sec === "number" ? sec : (t.startTime || 0));
    }

    selectTab(0, 0);

    return {
      onTimeUpdate: function (sec) {
        let target = 0;
        for (let i = 0; i < tabs.length; i++) {
          if (sec >= tabs[i].startTime) target = i;
        }
        if (target !== activeIdx) selectTab(target, sec);
        else syncTimedOverlays(gallery, sec);
      }
    };
  }

  /* ========================================================================
     10. SIRA SİZDE 1 — PARK KOMPOZİSYON OLUŞTURMA (Sürükle-Bırak)
     Always starts fresh on revisit; cross-fades to completed artwork on 7/7!
     ======================================================================== */
  function renderParkDnd(slide, host, ctx) {
    const d = slide.data;
    const placed = {};
    const unlockAt = typeof d.unlockAt === "number" ? d.unlockAt : 0;
    let interactionUnlocked = unlockAt <= 0;
    let selectedPieceId = null;
    let activeCleanup = null;
    let congratsTimer = null;

    const body = document.createElement("div");
    body.className = "scene-body park-scene-body";

    if (d.subtitle) {
      const subHeading = document.createElement("h3");
      subHeading.className = "park-subtitle";
      subHeading.textContent = d.subtitle;
      body.appendChild(subHeading);
    }

    const wrap = document.createElement("div");
    wrap.className = "park-dnd-wrap";

    // Left Canvas Column
    const canvasCol = document.createElement("div");
    canvasCol.className = "park-canvas-col";

    const stageBox = document.createElement("div");
    stageBox.className = "park-stage-box";
    stageBox.setAttribute("role", "region");
    stageBox.setAttribute("aria-label", "Park kompozisyonu yerleştirme alanı");
    stageBox.innerHTML =
      '<img class="park-bg-img" src="' + d.emptyBg + '" alt="" />' +
      '<img class="park-complete-img" src="' + d.completeBg + '" alt="" aria-hidden="true" />';
    stageBox.querySelector(".park-bg-img").alt = getAltText(d.emptyBg, null, "Boş park meydanı");
    stageBox.querySelector(".park-complete-img").alt = getAltText(d.completeBg, null, "Tamamlanmış çok figürlü park kompozisyonu");

    // (i) credit marker on canvas (visual only — hidden from screen readers)
    const markerWrap = document.createElement("div");
    markerWrap.className = "info-marker-wrap";
    markerWrap.setAttribute("aria-hidden", "true");
    markerWrap.style.zIndex = "18";
    markerWrap.innerHTML =
      '<div class="info-marker-label" aria-hidden="true">' + d.credit + '</div>' +
      '<button type="button" class="info-marker-btn" tabindex="-1" aria-hidden="true">i</button>';
    const parkInfoBtn = markerWrap.querySelector("button");
    const parkInfoLbl = markerWrap.querySelector(".info-marker-label");
    parkInfoBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = markerWrap.classList.toggle("is-open");
      parkInfoLbl.setAttribute("aria-hidden", String(!open));
    });
    stageBox.appendChild(markerWrap);

    const zoneEls = {};
    function getZoneBaseLabel(piece) {
      return piece.zoneLabel || (piece.category + " hedef alanı");
    }
    function getZoneAriaLabel(piece) {
      if (placed[piece.id]) {
        return "Eşleşti, " + getZoneBaseLabel(piece) + " (" + piece.label + ")";
      }
      return "Eşleştir, " + getZoneBaseLabel(piece);
    }
    function getPieceBaseLabel(piece) {
      const cat = String(piece.category || "").replace(/\s*•\s*/g, " ").trim();
      return piece.label + "-" + cat + " (" + getAltText(piece.src, null, piece.label) + ")";
    }
    function getPieceAriaLabel(piece) {
      const base = getPieceBaseLabel(piece);
      if (placed[piece.id]) return "Eşleşti, " + base;
      if (selectedPieceId === piece.id) return "Seçildi, " + base;
      return "Seçim yap, " + base;
    }
    d.pieces.forEach(function (piece) {
      const z = document.createElement("div");
      z.className = "park-drop-zone";
      z.dataset.pieceId = piece.id;
      z.style.left = piece.target.left + "%";
      z.style.top = piece.target.top + "%";
      z.style.width = piece.target.width + "%";
      z.style.height = piece.target.height + "%";
      z.style.zIndex = String(piece.target.zIndex);
      z.setAttribute("role", "button");
      z.setAttribute("tabindex", "0");
      z.setAttribute("aria-label", getZoneAriaLabel(piece));

      function activateZone() {
        if (!interactionUnlocked || placed[piece.id]) return;
        if (!selectedPieceId) {
          setStatus("Önce sağdaki listeden yerleştirmek istediğiniz parçayı seçiniz.", "");
          return;
        }
        const r = z.getBoundingClientRect();
        attemptPlace(selectedPieceId, piece.id, r.left + r.width / 2, r.top + r.height / 2, true);
      }

      z.addEventListener("click", activateZone);
      z.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateZone();
        }
      });

      stageBox.appendChild(z);
      zoneEls[piece.id] = z;
    });

    const stageFrame = document.createElement("div");
    stageFrame.className = "park-stage-frame";
    stageFrame.appendChild(stageBox);

    canvasCol.appendChild(stageFrame);

    // Right Draggable Palette Column
    const palCol = document.createElement("div");
    palCol.className = "park-palette-col";

    const palHead = document.createElement("div");
    palHead.className = "park-palette-head";
    const counterSpan = document.createElement("span");
    const retryMini = document.createElement("button");
    retryMini.type = "button";
    retryMini.className = "chapter-pill";
    retryMini.style.padding = "0.4cqh 0.9cqw";
    retryMini.style.fontSize = "1.45cqh";
    retryMini.textContent = "Sıfırla";
    palHead.appendChild(counterSpan);
    palHead.appendChild(retryMini);

    const gridSlot = document.createElement("div");
    gridSlot.className = "park-grid-slot";
    palCol.appendChild(palHead);
    palCol.appendChild(gridSlot);

    wrap.appendChild(canvasCol);
    wrap.appendChild(palCol);
    body.appendChild(wrap);
    host.appendChild(body);

    // Articulate-style "Tebrikler!" completion layer (brand teal palette)
    const congratsLayer = document.createElement("div");
    congratsLayer.className = "activity-congrats-layer";
    congratsLayer.setAttribute("role", "dialog");
    congratsLayer.setAttribute("aria-modal", "true");
    congratsLayer.setAttribute("aria-labelledby", "park-congrats-title");
    congratsLayer.hidden = true;
    congratsLayer.innerHTML =
      '<div class="activity-congrats-card">' +
        '<div class="activity-congrats-badge" aria-hidden="true">' +
          '<svg viewBox="0 0 120 120" fill="none">' +
            '<defs>' +
              '<linearGradient id="acTealDisc" x1="20%" y1="12%" x2="82%" y2="88%">' +
                '<stop offset="0%" stop-color="#3aa8a0" />' +
                '<stop offset="52%" stop-color="#1e6b66" />' +
                '<stop offset="100%" stop-color="#0f4e4a" />' +
              '</linearGradient>' +
              '<linearGradient id="acTealSheen" x1="25%" y1="5%" x2="70%" y2="60%">' +
                '<stop offset="0%" stop-color="rgba(255,255,255,0.42)" />' +
                '<stop offset="100%" stop-color="rgba(255,255,255,0)" />' +
              '</linearGradient>' +
            '</defs>' +
            '<circle cx="60" cy="60" r="54" stroke="#1e6b66" stroke-width="3.6" fill="#ffffff" />' +
            '<circle cx="60" cy="60" r="46.5" fill="url(#acTealDisc)" />' +
            '<ellipse cx="55" cy="36" rx="30" ry="18" fill="url(#acTealSheen)" />' +
            '<path d="M35 61.5 C40 65.5 47 72 52.5 80 C62.5 61.5 76 46 89.5 34.5 C92 32.4 95.5 35.4 93 38.4 C79.5 53 66.5 70 56 88 C54.2 91 50.4 91.2 48.3 88.4 C42.8 80.5 36.8 72.5 31.5 66.5 C29.2 63.8 32.3 59.4 35 61.5 Z" fill="#ffffff" stroke="#0c4441" stroke-width="2" stroke-linejoin="round" />' +
          '</svg>' +
        '</div>' +
        '<h3 id="park-congrats-title" class="activity-congrats-title">Tebrikler!</h3>' +
        '<button type="button" class="activity-congrats-btn">Devam et</button>' +
      '</div>';

    const congratsBtn = congratsLayer.querySelector(".activity-congrats-btn");
    function hideCongratsLayer() {
      if (congratsTimer) { clearTimeout(congratsTimer); congratsTimer = null; }
      congratsLayer.classList.remove("is-visible");
      congratsLayer.hidden = true;
    }
    function showCongratsLayer() {
      congratsLayer.hidden = false;
      window.requestAnimationFrame(function () {
        congratsLayer.classList.add("is-visible");
        try { congratsBtn.focus(); } catch (_) {}
      });
    }
    congratsBtn.addEventListener("click", function () {
      hideCongratsLayer();
      if (ctx.advanceSlide) ctx.advanceSlide();
    });
    congratsLayer.addEventListener("click", function (e) {
      if (e.target === congratsLayer) hideCongratsLayer();
    });
    congratsLayer.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        hideCongratsLayer();
      }
    });
    host.appendChild(congratsLayer);

    function setStatus(msg) {
      if (ctx.announce && msg) ctx.announce(msg);
    }

    function syncInteractionLock() {
      wrap.classList.toggle("is-dnd-locked", !interactionUnlocked);
      retryMini.disabled = !interactionUnlocked;
      gridSlot.querySelectorAll(".park-piece-card").forEach(function (c) {
        c.disabled = !interactionUnlocked;
        c.setAttribute("aria-disabled", String(!interactionUnlocked));
      });
      Object.keys(zoneEls).forEach(function (k) {
        const z = zoneEls[k];
        if (!placed[k]) z.setAttribute("tabindex", interactionUnlocked ? "0" : "-1");
      });
    }

    function placedCount() {
      return Object.keys(placed).length;
    }

    function findHoveredTarget(x, y) {
      // Check unplaced zones; prefer smallest area if overlapping (e.g., girls_sit over bench)
      let best = null;
      let bestArea = Infinity;
      d.pieces.forEach(function (p) {
        if (placed[p.id]) return;
        const r = zoneEls[p.id].getBoundingClientRect();
        if (x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12) {
          const area = r.width * r.height;
          if (area < bestArea) {
            bestArea = area;
            best = p.id;
          }
        }
      });
      return best;
    }

    function clearHovers() {
      Object.keys(zoneEls).forEach(function (k) {
        zoneEls[k].classList.remove("is-drag-over");
      });
    }

    function attemptPlace(draggedId, targetZoneId, dropX, dropY, viaKeyboard) {
      if (!interactionUnlocked) return;
      const piece = d.pieces.find(function (p) { return p.id === draggedId; });
      if (!piece || placed[draggedId]) return;

      if (piece.requires && !placed[piece.requires]) {
        ctx.playSfx("wrong");
        setStatus(piece.hint, "is-err");
        shakeCard(draggedId);
        return;
      }

      if (draggedId === targetZoneId) {
        placed[draggedId] = true;
        selectedPieceId = null;
        const z = zoneEls[draggedId];
        z.classList.add("is-placed");
        z.setAttribute("aria-label", getZoneAriaLabel(piece));
        z.setAttribute("aria-disabled", "true");
        z.setAttribute("tabindex", "-1");
        z.innerHTML = '<img class="park-placed-sprite" src="' + piece.src + '" alt="" />' ;
        z.querySelector("img").alt = getAltText(piece.src, null, piece.label);
        ctx.spawnParticles(dropX, dropY, "#1e6b66", 14);

        const doneAll = placedCount() >= d.pieces.length;
        if (doneAll) {
          stageBox.classList.add("is-completed");
          const compImg = stageBox.querySelector(".park-complete-img");
          if (compImg) compImg.removeAttribute("aria-hidden");
          ctx.playSfx("complete");
          ctx.spawnParticles(dropX, dropY, "#1e6b66", 24);
          ctx.markSlideComplete(slide.id);
          if (congratsTimer) clearTimeout(congratsTimer);
          congratsTimer = setTimeout(showCongratsLayer, 950);
        } else {
          ctx.playSfx("correct");
          setStatus("Harika! " + piece.label + " (" + piece.category + ") doğru plana yerleşti. Kalan parça: " + (d.pieces.length - placedCount()) + ".", "is-ok");
        }
        renderPalette(false);
        if (viaKeyboard && !doneAll) {
          const nextCard = gridSlot.querySelector(".park-piece-card");
          if (nextCard) setTimeout(function () { try { nextCard.focus(); } catch (_) {} }, 40);
        }
      } else {
        ctx.playSfx("wrong");
        setStatus("Yanlış plan! " + piece.hint, "is-err");
        shakeCard(draggedId);
      }
    }

    function shakeCard(pieceId) {
      const el = gridSlot.querySelector('.park-piece-card[data-piece-id="' + pieceId + '"]');
      if (!el) return;
      el.classList.remove("is-wrong");
      void el.offsetWidth;
      el.classList.add("is-wrong");
      setTimeout(function () { el.classList.remove("is-wrong"); }, 450);
    }

    function toggleSelectPiece(piece) {
      if (!interactionUnlocked) return;
      selectedPieceId = selectedPieceId === piece.id ? null : piece.id;
      gridSlot.querySelectorAll(".park-piece-card").forEach(function (c) {
        const isSel = c.dataset.pieceId === selectedPieceId;
        const pObj = d.pieces.find(function (item) { return item.id === c.dataset.pieceId; });
        c.classList.toggle("is-selected", isSel);
        c.setAttribute("aria-pressed", String(isSel));
        if (pObj) c.setAttribute("aria-label", getPieceAriaLabel(pObj));
      });
      if (selectedPieceId) {
        setStatus(piece.label + " seçildi — yerleştirmek istediğiniz hedef alana tıklayın veya Tab tuşuyla hedef alana gidip Enter tuşuna basın.", "");
      } else {
        setStatus(piece.label + " seçimi kaldırıldı.", "");
      }
    }

    function attachDrag(card, piece) {
      let skipNextClick = false;
      card.addEventListener("click", function () {
        if (skipNextClick) {
          skipNextClick = false;
          return;
        }
        toggleSelectPiece(piece);
      });
      card.addEventListener("pointerdown", function (e) {
        if (!interactionUnlocked) return;
        if (e.button !== 0 && e.pointerType === "mouse") return;
        e.preventDefault();
        const startX = e.clientX;
        const startY = e.clientY;
        let lastX = startX;
        let dragging = false;
        let ghost = null;
        let curZone = null;

        function begin(ev) {
          dragging = true;
          if (selectedPieceId) {
            selectedPieceId = null;
            gridSlot.querySelectorAll(".park-piece-card").forEach(function (c) {
              const pObj = d.pieces.find(function (item) { return item.id === c.dataset.pieceId; });
              c.classList.remove("is-selected");
              c.setAttribute("aria-pressed", "false");
              if (pObj) c.setAttribute("aria-label", getPieceAriaLabel(pObj));
            });
          }
          card.classList.add("is-dragging");
          ghost = document.createElement("div");
          ghost.className = "park-drag-ghost";
          ghost.innerHTML = '<img src="' + piece.src + '" alt="" aria-hidden="true" />';
          ghost.style.left = ev.clientX + "px";
          ghost.style.top = ev.clientY + "px";
          ghost.style.transform = "translate(-50%, -50%) scale(1.12)";
          document.body.appendChild(ghost);
        }

        function onMove(ev) {
          if (!dragging && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 4) begin(ev);
          if (!dragging || !ghost) return;
          const vx = ev.clientX - lastX;
          lastX = ev.clientX;
          const tilt = Math.max(-12, Math.min(12, vx * 0.85));
          ghost.style.left = ev.clientX + "px";
          ghost.style.top = ev.clientY + "px";
          ghost.style.transform = "translate(-50%, -50%) scale(1.12) rotate(" + tilt.toFixed(1) + "deg)";

          const hov = findHoveredTarget(ev.clientX, ev.clientY);
          if (hov !== curZone) {
            clearHovers();
            if (hov) zoneEls[hov].classList.add("is-drag-over");
            curZone = hov;
          }
        }

        function cleanup() {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", cleanup);
          clearHovers();
          card.classList.remove("is-dragging");
          if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
          ghost = null;
          activeCleanup = null;
        }

        function onUp(ev) {
          const wasDrag = dragging;
          const dropTarget = wasDrag ? findHoveredTarget(ev.clientX, ev.clientY) : null;
          cleanup();
          skipNextClick = true;
          setTimeout(function () { skipNextClick = false; }, 120);
          if (!wasDrag) {
            toggleSelectPiece(piece);
            return;
          }
          if (dropTarget) attemptPlace(piece.id, dropTarget, ev.clientX, ev.clientY, false);
        }

        activeCleanup = cleanup;
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", cleanup);
      });
    }

    function renderPalette(animate) {
      counterSpan.textContent = "Parçalar (" + placedCount() + "/" + d.pieces.length + ")";
      const rem = d.pieces.filter(function (p) { return !placed[p.id]; });
      const doneList = d.pieces.filter(function (p) { return Boolean(placed[p.id]); });
      gridSlot.innerHTML = "";

      if (rem.length > 0) {
        const grid = document.createElement("div");
        grid.className = "park-pieces-grid";
        rem.forEach(function (p) {
          const card = document.createElement("button");
          card.type = "button";
          card.className = "park-piece-card" + (selectedPieceId === p.id ? " is-selected" : "");
          card.dataset.pieceId = p.id;
          card.setAttribute("aria-pressed", String(selectedPieceId === p.id));
          card.setAttribute("aria-label", getPieceAriaLabel(p));
          card.innerHTML =
            '<img class="park-piece-thumb" src="' + p.src + '" alt="" aria-hidden="true" />' +
            '<span class="park-piece-name">' + p.label + '</span>';
          attachDrag(card, p);
          grid.appendChild(card);
        });
        gridSlot.appendChild(grid);
      }

      if (doneList.length > 0) {
        const matchedSrWrap = document.createElement("div");
        matchedSrWrap.className = "sr-only park-matched-sr-list";
        doneList.forEach(function (p) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sr-only";
          btn.tabIndex = -1;
          btn.setAttribute("aria-disabled", "true");
          btn.textContent = getPieceAriaLabel(p);
          matchedSrWrap.appendChild(btn);
        });
        gridSlot.appendChild(matchedSrWrap);
      }

      syncInteractionLock();
    }

    retryMini.addEventListener("click", function () {
      if (!interactionUnlocked) return;
      hideCongratsLayer();
      Object.keys(placed).forEach(function (k) { delete placed[k]; });
      selectedPieceId = null;
      stageBox.classList.remove("is-completed");
      const compImg = stageBox.querySelector(".park-complete-img");
      if (compImg) compImg.setAttribute("aria-hidden", "true");
      d.pieces.forEach(function (p) {
        const z = zoneEls[p.id];
        z.classList.remove("is-placed");
        z.removeAttribute("aria-disabled");
        z.setAttribute("tabindex", interactionUnlocked ? "0" : "-1");
        z.setAttribute("aria-label", getZoneAriaLabel(p));
        z.innerHTML = "";
      });
      renderPalette(true);
    });

    renderPalette(true);
    return {
      onTimeUpdate: function (sec) {
        if (!interactionUnlocked && sec >= unlockAt) {
          interactionUnlocked = true;
          syncInteractionLock();
          if (ctx.announce) ctx.announce("Parçalar etkinleşti. Artık sürükleyip bırakabilirsiniz.");
        } else if (interactionUnlocked && unlockAt > 0 && sec < 0.35 && placedCount() === 0) {
          interactionUnlocked = false;
          selectedPieceId = null;
          if (activeCleanup) activeCleanup();
          syncInteractionLock();
        }
      },
      destroy: function () {
        if (congratsTimer) { clearTimeout(congratsTimer); congratsTimer = null; }
        if (activeCleanup) activeCleanup();
      }
    };
  }

  /* ========================================================================
     11. STUDIO STEPS (Sahne 11: Eskizden Taslağa — Pure Timeline Walkthrough)
     Zero bottom numbered pills! Progresses automatically along audio timeline
     with timed green checkmark highlights & smooth visual transitions.
     ======================================================================== */
  function renderStudioSteps(slide, host, ctx) {
    const steps = slide.data.steps;
    let activeIdx = -1;
    let isPickedState = false;
    let showAlt = false;

    const body = document.createElement("div");
    body.className = "scene-body";

    const wrap = document.createElement("div");
    wrap.className = "studio-wrap studio-wrap-full";

    const main = document.createElement("div");
    main.className = "studio-main studio-main-solo";

    const visualPanel = document.createElement("div");
    visualPanel.className = "studio-visual-panel";

    main.appendChild(visualPanel);
    wrap.appendChild(main);
    body.appendChild(wrap);
    host.appendChild(body);

    function applyPickState(st, picked) {
      if (st.mode === "choice-grid") {
        const g = visualPanel.querySelector(".studio-choice-grid");
        if (!g) return;
        g.classList.toggle("has-pick", picked);
        const cards = g.querySelectorAll(".studio-choice-card");
        st.choices.forEach(function (ch, idx) {
          const card = cards[idx];
          if (!card) return;
          const isSel = Boolean(picked && ch.selected);
          card.classList.toggle("is-picked", isSel);
          const tick = card.querySelector(".studio-picked-tick");
          if (tick) tick.hidden = !isSel;
        });
      } else if (st.mode === "method-choice") {
        const pair = visualPanel.querySelector(".studio-method-pair");
        if (!pair) return;
        pair.classList.toggle("has-pick", picked);
        const tick = pair.querySelector(".studio-method-tick");
        if (tick) tick.hidden = !picked;
      }
    }

    function drawStepContent(st, picked, sec) {
      visualPanel.innerHTML = "";

      if (st.mode === "choice-grid") {
        const g = document.createElement("div");
        g.className = "studio-choice-grid" + (picked ? " has-pick" : "");
        st.choices.forEach(function (ch, idx) {
          const card = document.createElement("div");
          const chTone = SKETCH_BORDER_TONES[ch.src] || "";
          card.className =
            "studio-choice-card is-slide-in" +
            (chTone ? " is-sketch-framed" : "") +
            (picked && ch.selected ? " is-picked" : "");
          if (chTone) card.style.setProperty("--sketch-border", chTone);
          card.style.setProperty("--slide-delay", (idx * 220) + "ms");
          card.innerHTML =
            '<img class="bg" src="' + ch.src + '" alt="" />' +
            '<span class="studio-choice-label">' + ch.label + '</span>' +
            (ch.selected ? '<img class="studio-picked-tick" src="assets/ui/12_secenek_DOGRU_100.webp" alt="Seçilen konu"' + (picked ? "" : " hidden") + ' />' : "");
          card.querySelector("img.bg").alt = getAltText(ch.src, ch.alt, ch.label);
          g.appendChild(card);
        });
        visualPanel.appendChild(g);
      } else if (st.mode === "photo-grid-emboss" && st.photos) {
        const g = document.createElement("div");
        g.className = "studio-photo-grid";
        st.photos.forEach(function (ph, idx) {
          const card = document.createElement("div");
          card.className = "gallery-card studio-photo-card";
          card.style.setProperty("--delay", (idx * 120) + "ms");
          card.appendChild(createArtFrame({
            src: ph.src,
            showCaption: false,
            credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
            overlay: ph.overlay,
            contain: true
          }, ctx));
          g.appendChild(card);
        });
        visualPanel.appendChild(g);
      } else if (st.mode === "method-choice") {
        const pair = document.createElement("div");
        pair.className = "gallery-row cols-2 studio-method-pair" + (picked ? " has-pick" : "");

        const items = [
          { src: st.leftImage || st.image, cls: "is-left", selected: false },
          { src: st.rightImage || st.image, cls: "is-right", selected: true }
        ];
        items.forEach(function (it, idx) {
          const card = document.createElement("div");
          card.className = "gallery-card studio-method-card " + it.cls;
          card.style.setProperty("--delay", (idx * 120) + "ms");
          const frame = createArtFrame({
            src: it.src,
            showCaption: false,
            credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
            contain: true
          }, ctx);
          if (it.selected) {
            const mediaWrap = frame.querySelector(".art-media-wrap") || frame;
            const tick = document.createElement("img");
            tick.className = "studio-picked-tick studio-method-tick";
            tick.src = "assets/ui/12_secenek_DOGRU_100.webp";
            tick.alt = "Tonal Yöntem Seçildi";
            tick.hidden = !picked;
            mediaWrap.appendChild(tick);
          }
          card.appendChild(frame);
          pair.appendChild(card);
        });

        visualPanel.appendChild(pair);
        setupEqualHeightRow(pair);
      } else {
        const frame = createArtFrame({
          src: st.image,
          caption: st.title,
          credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir.",
          overlay: st.overlay,
          timedHighlights: st.timedHighlights,
          contain: true,
          extraClass: "studio-art-animate"
        }, ctx);
        frame.style.flex = "1 1 auto";
        frame.style.height = "100%";
        visualPanel.appendChild(frame);
      }
      syncTimedOverlays(visualPanel, sec || 0);
    }

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < steps.length; i++) {
        if (sec >= steps[i].startTime) t = i;
      }
      const st = steps[t];
      const shouldPick = typeof st.pickAt === "number" ? sec >= st.pickAt : false;

      if (t !== activeIdx) {
        activeIdx = t;
        isPickedState = shouldPick;
        drawStepContent(st, isPickedState, sec);
      } else if (shouldPick !== isPickedState) {
        isPickedState = shouldPick;
        applyPickState(st, isPickedState);
        syncTimedOverlays(visualPanel, sec);
      } else {
        syncTimedOverlays(visualPanel, sec);
      }
    }

    syncTime(0);

    return {
      onTimeUpdate: syncTime
    };
  }

  /* ========================================================================
     12. SIRA SİZDE 2 — Pure Timeline Studio Brief + Interactive Slider
     Zero numbered 1.2.3.4. tabs! Progresses seamlessly along audio timeline.
     ======================================================================== */
  function renderStudioBrief(slide, host, ctx) {
    const stages = slide.data.stages || [];
    let activeIdx = -1;
    let sceneCardRefs = [];

    const body = document.createElement("div");
    body.className = "scene-body timeline-story-body";

    const headerWrap = document.createElement("div");
    headerWrap.className = "timeline-story-head";
    const sub = document.createElement("h3");
    sub.className = "chapter-subtitle";
    const desc = document.createElement("p");
    desc.className = "chapter-desc";
    headerWrap.appendChild(sub);
    headerWrap.appendChild(desc);

    const contentSlot = document.createElement("div");
    contentSlot.className = "timeline-stage-slot";

    body.appendChild(headerWrap);
    body.appendChild(contentSlot);
    host.appendChild(body);

    function showStage(idx, sec) {
      activeIdx = idx;
      sceneCardRefs = [];
      const st = stages[idx];
      if (!st) return;

      const hasHeader = Boolean(st.subtitle || st.text);
      headerWrap.hidden = !hasHeader;
      if (hasHeader) {
        headerWrap.classList.remove("is-animating");
        void headerWrap.offsetWidth;
        headerWrap.classList.add("is-animating");
      }

      sub.textContent = st.subtitle || "";
      sub.hidden = !st.subtitle;
      desc.textContent = st.text || "";
      desc.hidden = !st.text;
      contentSlot.innerHTML = "";

      if (st.scenes) {
        const g = document.createElement("div");
        g.className = "studio-photo-grid brief-photo-grid";
        st.scenes.forEach(function (sc) {
          const c = document.createElement("div");
          c.className = "studio-photo-card brief-scene-card";
          c.appendChild(createArtFrame({ src: sc.src, contain: true, credit: sc.credit !== undefined ? sc.credit : "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }, ctx));
          g.appendChild(c);
          sceneCardRefs.push({ el: c, highlightAt: sc.highlightAt || 0, highlightEnd: sc.highlightEnd || 0 });
        });
        contentSlot.appendChild(g);
        syncSceneHighlights(sec);
      } else if (st.image) {
        const row = document.createElement("div");
        row.className = "gallery-row cols-1";
        const card = document.createElement("div");
        card.className = "gallery-card";
        card.appendChild(createArtFrame({ src: st.image, contain: true, credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }, ctx));
        row.appendChild(card);
        contentSlot.appendChild(row);
      } else if (st.leftImage && st.rightImage) {
        // Interactive Before/After Comparison Slider (exact 16:9 aspect stage — zero cropping)
        const stage = document.createElement("div");
        stage.className = "compare-slider-stage";
        const box = document.createElement("div");
        box.className = "compare-slider-box is-sketch-framed";
        box.style.setProperty("--sketch-border", "#c8cbce");
        box.innerHTML =
          '<img class="compare-img-base" src="' + st.rightImage + '" alt="" />' +
          '<div class="compare-clip"><img class="compare-img-top" src="' + st.leftImage + '" alt="" /></div>' +
          (st.leftLabel ? '<span class="compare-tag left">' + st.leftLabel + '</span>' : "") +
          (st.rightLabel ? '<span class="compare-tag right">' + st.rightLabel + '</span>' : "") +
          '<div class="compare-handle" role="slider" tabindex="0" aria-label="Çizgisel ve tonal anlatım karşılaştırma sürgüsü" aria-valuemin="5" aria-valuemax="95" aria-valuenow="50" aria-valuetext="%50 çizgisel, %50 tonal"><span class="compare-knob" aria-hidden="true">↔</span></div>';
        box.querySelector(".compare-img-base").alt = getAltText(st.rightImage, null, st.rightLabel || "Tonal Yöntem");
        box.querySelector(".compare-img-top").alt = getAltText(st.leftImage, null, st.leftLabel || "Çizgisel Yöntem");
        const clip = box.querySelector(".compare-clip");
        const handle = box.querySelector(".compare-handle");
        let curPct = 50;

        function setPct(p) {
          const clamped = Math.round(Math.max(5, Math.min(95, p)));
          curPct = clamped;
          clip.style.clipPath = "inset(0 " + (100 - clamped) + "% 0 0)";
          handle.style.left = clamped + "%";
          handle.setAttribute("aria-valuenow", String(clamped));
          handle.setAttribute("aria-valuetext", "%" + clamped + " " + (st.leftLabel || "Çizgisel Yöntem") + ", %" + (100 - clamped) + " " + (st.rightLabel || "Tonal Yöntem"));
        }
        function updateFromX(clientX) {
          const r = box.getBoundingClientRect();
          setPct(((clientX - r.left) / r.width) * 100);
        }
        handle.addEventListener("keydown", function (e) {
          let next = null;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = curPct - 10;
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = curPct + 10;
          else if (e.key === "Home") next = 5;
          else if (e.key === "End") next = 95;
          if (next !== null) {
            e.preventDefault();
            e.stopPropagation();
            setPct(next);
            if (ctx.announce) ctx.announce(handle.getAttribute("aria-valuetext"));
          }
        });
        box.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          updateFromX(e.clientX);
          function move(ev) { updateFromX(ev.clientX); }
          function up() { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); }
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        });
        stage.appendChild(box);
        contentSlot.appendChild(stage);
      } else if (st.images) {
        const g = document.createElement("div");
        g.className = "gallery-row cols-" + Math.min(2, Math.max(1, st.images.length));
        st.images.forEach(function (im, ii) {
          const c = document.createElement("div");
          c.className = "gallery-card";
          c.style.setProperty("--delay", ii * 140 + "ms");
          c.appendChild(createArtFrame({ src: im.src, caption: im.caption, showCaption: Boolean(im.caption), contain: true, credit: "Bu görsel yapay zekâ araçlarından yararlanılarak üretilmiştir." }, ctx));
          g.appendChild(c);
        });
        contentSlot.appendChild(g);
        setupEqualHeightRow(g);
      }
    }

    function syncSceneHighlights(sec) {
      sceneCardRefs.forEach(function (ref, i) {
        const endAt = ref.highlightEnd || (sceneCardRefs[i + 1] ? sceneCardRefs[i + 1].highlightAt : 29.8);
        ref.el.classList.toggle("is-spoken-focus", sec >= ref.highlightAt && sec < endAt);
      });
    }

    function syncTime(sec) {
      let t = 0;
      for (let i = 0; i < stages.length; i++) {
        if (sec >= stages[i].startTime) t = i;
      }
      if (t !== activeIdx) showStage(t, sec);
      else if (sceneCardRefs.length) syncSceneHighlights(sec);
    }

    syncTime(0);

    return {
      onTimeUpdate: syncTime
    };
  }

  /* ========================================================================
     13. ÖZ DEĞERLENDİRME (Sahne 13 — Articulate Reference Standard)
     ======================================================================== */
  function renderSelfEval(slide, host, ctx) {
    const d = slide.data;
    const answers = {};
    let completedOnce = false;

    const body = document.createElement("div");
    body.className = "scene-body eval-scene-body";

    const wrap = document.createElement("div");
    wrap.className = "eval-wrap";

    const headRow = document.createElement("div");
    headRow.className = "eval-head-row";
    headRow.setAttribute("aria-hidden", "true");
    const colHead = document.createElement("div");
    colHead.className = "eval-col-headers";
    d.columns.forEach(function (c) {
      const sp = document.createElement("span");
      sp.textContent = c;
      colHead.appendChild(sp);
    });
    headRow.appendChild(colHead);
    wrap.appendChild(headRow);

    d.statements.forEach(function (stmt, rIdx) {
      const row = document.createElement("div");
      const isTwoLine = stmt.length > 80;
      row.className = "eval-row" + (isTwoLine ? " is-two-line" : "");
      row.style.setProperty("--delay", 80 + rIdx * 80 + "ms");

      const txt = document.createElement("div");
      txt.className = "eval-statement";
      txt.textContent = stmt;

      const radios = document.createElement("div");
      radios.className = "eval-radios";
      radios.setAttribute("role", "radiogroup");

      const rowBtns = d.columns.map(function (colName, cIdx) {
        const rb = document.createElement("button");
        rb.type = "button";
        rb.className = "eval-radio-btn";
        rb.setAttribute("role", "radio");
        rb.setAttribute("aria-checked", "false");
        rb.setAttribute("aria-label", colName);
        rb.innerHTML = '<span class="eval-radio-dot" aria-hidden="true"></span>';
        rb.addEventListener("click", function () {
          answers[rIdx] = cIdx;
          rowBtns.forEach(function (b, bi) {
            const checked = bi === cIdx;
            b.classList.toggle("is-checked", checked);
            b.setAttribute("aria-checked", String(checked));
          });
          ctx.playSfx("correct");
          if (!completedOnce && Object.keys(answers).length >= d.statements.length) {
            completedOnce = true;
            ctx.markSlideComplete(slide.id);
            if (ctx.announce) ctx.announce("Tüm öz değerlendirme maddeleri işaretlendi.");
          }
        });
        radios.appendChild(rb);
        return rb;
      });

      row.appendChild(txt);
      row.appendChild(radios);
      wrap.appendChild(row);
    });

    body.appendChild(wrap);

    if (d.instruction) {
      const instr = document.createElement("p");
      instr.className = "eval-bottom-instr";
      instr.textContent = d.instruction;
      body.appendChild(instr);
    }

    host.appendChild(body);
    return {};
  }

  /* ========================================================================
     14. SAHNELERİN TAMAMLANMA DURUMU (Sahne 14 — Articulate Reference Standard)
     ======================================================================== */
  function renderCompletionDashboard(slide, host, ctx) {
    const d = slide.data;
    const body = document.createElement("div");
    body.className = "scene-body dash-scene-body";

    const wrap = document.createElement("div");
    wrap.className = "dash-wrap";

    const grid = document.createElement("div");
    grid.className = "dash-grid";

    // List all slides except Sahne 14 & Sahne 15 (the 13 content/activity scenes)
    const trackedSlides = ctx.getSlides().filter(function (s) {
      return s.id !== "s14" && s.id !== "s15";
    });

    const DONE_ICON_SVG =
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="#217070"/>' +
      '<path d="M13 24.5 L20.5 32 L35.5 17" fill="none" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const TODO_ICON_SVG =
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="#CC0000"/>' +
      '<path d="M15 15 L33 33 M33 15 L15 33" fill="none" stroke="#FFFFFF" stroke-width="7.2" stroke-linecap="round"/></svg>';

    let allDone = true;
    trackedSlides.forEach(function (s) {
      const done = ctx.isSlideVisited(s.id);
      if (!done) allDone = false;

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "dash-pill " + (done ? "is-done" : "is-todo");
      pill.title = done ? s.menuTitle + " (Tamamlandı)" : s.menuTitle + " (Tamamlamak için tıklayın)";
      pill.setAttribute("aria-label", s.menuTitle + " — " + (done ? "Tamamlandı" : "Tamamlanmadı, tamamlamak için tıklayın"));
      pill.innerHTML =
        '<span class="dash-status-icon" aria-hidden="true">' + (done ? DONE_ICON_SVG : TODO_ICON_SVG) + '</span>' +
        '<span class="dash-pill-label"></span>';
      pill.querySelector(".dash-pill-label").textContent = s.menuTitle;
      pill.addEventListener("click", function () {
        ctx.goToSlideById(s.id);
      });
      grid.appendChild(pill);
    });

    wrap.appendChild(grid);

    if (!allDone) {
      const footer = document.createElement("div");
      footer.className = "dash-footer";
      const msg = document.createElement("p");
      msg.className = "dash-msg";
      msg.textContent = d.incompleteMsg;
      footer.appendChild(msg);
      wrap.appendChild(footer);
    }

    body.appendChild(wrap);

    if (allDone) {
      const finishBtn = createImgButton("assets/ui/buton12_etkinligi_bitir.webp", "Etkinliği Bitir", function () {
        ctx.goToSlideById("s15");
      });
      finishBtn.classList.add("dash-finish-btn");
      body.appendChild(finishBtn);
    }

    host.appendChild(body);
    return {};
  }

  /* ========================================================================
     15. TEBRİKLER (Sahne 15 — 2-Part Articulate Reference + EBA Video Outro)
     Part 1 (0.0s–5.0s): Solid #DFF2FC sky-blue canvas, deep navy (#000555)
       "Tebrikler!" & "Etkinliği tamamladınız." upward fly-ins + #042869
       hollow checkmark ring + scene_15.wav voiceover.
     Part 2 (5.0s–10.57s): Instant hard cut to full-bleed #FFFFFF EBA logo
       outro video (outro_eba.mp4) with synchronized Play/Pause/Seek/Volume.
     ======================================================================== */
  function renderCongrats(slide, host, ctx) {
    const d = slide.data || {};
    const part1End = typeof d.part1Duration === "number" ? d.part1Duration : 5.0;
    const audioStart = typeof d.audioStart === "number" ? d.audioStart : 0.35;

    const wrap = document.createElement("div");
    wrap.className = "congrats-outro-stage";

    // Part 1: Articulate Reference Tebrikler Screen (#DFF2FC)
    const part1 = document.createElement("div");
    part1.className = "congrats-part1";
    part1.setAttribute("role", "region");
    part1.setAttribute("aria-label", "Tebrikler, etkinliği tamamladınız");
    part1.innerHTML =
      '<h2 class="congrats-p1-title" tabindex="-1"></h2>' +
      '<div class="congrats-p1-check" aria-hidden="true">' +
        '<svg viewBox="0 0 450 450" class="congrats-p1-check-svg">' +
          '<circle cx="225" cy="225" r="203" fill="none" stroke="#042869" stroke-width="26" />' +
          '<path d="M116 232 L192 308 L340 156" fill="none" stroke="#042869" stroke-width="28" stroke-linecap="square" stroke-linejoin="miter" />' +
        '</svg>' +
      '</div>' +
      '<p class="congrats-p1-sub"></p>';

    const titleEl = part1.querySelector(".congrats-p1-title");
    const checkEl = part1.querySelector(".congrats-p1-check");
    const subEl = part1.querySelector(".congrats-p1-sub");
    titleEl.textContent = d.headline || "Tebrikler!";
    subEl.textContent = d.subline || "Etkinliği tamamladınız.";

    // Part 2: EBA Outro Video on Solid White (#FFFFFF)
    const part2 = document.createElement("div");
    part2.className = "congrats-part2";
    part2.hidden = true;

    const video = document.createElement("video");
    video.className = "congrats-eba-video";
    video.src = d.videoSrc || "assets/video/outro_eba.mp4";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.controls = false;
    video.setAttribute("aria-label", "EBA logosu bitiş animasyonu");
    part2.appendChild(video);

    wrap.appendChild(part1);
    wrap.appendChild(part2);
    host.appendChild(wrap);

    // Part 1 narration audio (scene_15.wav)
    const voice = d.audioSrc ? new Audio(d.audioSrc) : null;
    if (voice) {
      voice.preload = "auto";
    }

    let lastSec = 0;
    let activePart = 1;
    let destroyed = false;

    function applyMediaSettings(vol, muted, rate) {
      const v = typeof vol === "number" ? Math.max(0, Math.min(1, vol)) : (ctx.getVolume ? ctx.getVolume() : 0.8);
      const m = typeof muted === "boolean" ? muted : (ctx.isMuted ? ctx.isMuted() : false);
      const r = typeof rate === "number" ? rate : (ctx.getPlaybackRate ? ctx.getPlaybackRate() : 1);
      if (voice) {
        voice.volume = m ? 0 : v;
        voice.muted = m;
        voice.playbackRate = r;
      }
      video.volume = m ? 0 : v;
      video.muted = m;
      video.playbackRate = r;
    }

    applyMediaSettings();

    function syncAt(sec, forceSeek) {
      if (destroyed) return;
      lastSec = sec;
      const playing = ctx.isPlaying ? ctx.isPlaying() : false;

      if (sec < part1End) {
        if (activePart !== 1) {
          activePart = 1;
          part1.hidden = false;
          part2.hidden = true;
          try { video.pause(); } catch (_) {}
        }

        titleEl.classList.toggle("is-in", sec >= 0.25);
        subEl.classList.toggle("is-in", sec >= 0.75);
        checkEl.classList.toggle("is-in", sec >= 1.5);

        if (voice) {
          const voiceDur = Number.isFinite(voice.duration) && voice.duration > 0.2 ? voice.duration : 3.35;
          const voiceOffset = sec - audioStart;
          if (voiceOffset >= 0 && voiceOffset < voiceDur - 0.04) {
            if (forceSeek || Math.abs((voice.currentTime || 0) - voiceOffset) > 0.35) {
              try {
                if (voice.readyState >= 1) voice.currentTime = Math.max(0, voiceOffset);
              } catch (_) {}
            }
            if (playing && voice.paused) {
              voice.play().catch(function () {});
            } else if (!playing && !voice.paused) {
              try { voice.pause(); } catch (_) {}
            }
          } else {
            if (!voice.paused) {
              try { voice.pause(); } catch (_) {}
            }
            if (voiceOffset < 0 && voice.readyState >= 1 && voice.currentTime > 0.05) {
              try { voice.currentTime = 0; } catch (_) {}
            }
          }
        }
      } else {
        if (activePart !== 2) {
          activePart = 2;
          part1.hidden = true;
          part2.hidden = false;
          if (ctx.announce) ctx.announce("EBA logosu bitiş animasyonu oynatılıyor.");
          if (voice) {
            try { voice.pause(); } catch (_) {}
          }
        }

        const vDur = Number.isFinite(video.duration) && video.duration > 0.2 ? video.duration : 5.568;
        const vOffset = Math.max(0, Math.min(vDur - 0.02, sec - part1End));
        if (forceSeek || !playing || Math.abs((video.currentTime || 0) - vOffset) > 0.35) {
          try {
            if (video.readyState >= 1) video.currentTime = vOffset;
          } catch (_) {}
        }
        if (playing && sec < part1End + vDur - 0.04) {
          if (video.paused) {
            video.play().catch(function () {});
          }
        } else if (!video.paused) {
          try { video.pause(); } catch (_) {}
        }
      }
    }

    video.addEventListener("loadedmetadata", function () {
      if (!destroyed && activePart === 2) syncAt(lastSec, true);
    });
    if (voice) {
      voice.addEventListener("loadedmetadata", function () {
        if (!destroyed && activePart === 1) syncAt(lastSec, true);
      });
    }

    syncAt(0, true);

    return {
      onTimeUpdate: function (sec) {
        syncAt(sec, false);
      },
      onPlayStateChange: function () {
        syncAt(lastSec, true);
      },
      onVolumeChange: function (vol, muted, rate) {
        applyMediaSettings(vol, muted, rate);
      },
      destroy: function () {
        destroyed = true;
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (_) {}
        if (voice) {
          try {
            voice.pause();
            voice.removeAttribute("src");
            voice.load();
          } catch (_) {}
        }
      }
    };
  }

  global.SceneRenderers = {
    intro: renderIntro,
    objectives: renderObjectives,
    "timeline-gallery": renderTimelineGallery,
    quiz: renderQuiz,
    reflection: renderReflection,
    masterpieces: renderMasterpieces,
    "methods-tools": renderTabsGallery,
    "tabs-gallery": renderTabsGallery,
    "park-composition-dnd": renderParkDnd,
    "studio-steps": renderStudioSteps,
    "studio-brief": renderStudioBrief,
    "self-eval": renderSelfEval,
    "completion-dashboard": renderCompletionDashboard,
    congrats: renderCongrats
  };
})(window);

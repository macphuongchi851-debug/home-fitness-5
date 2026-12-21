// Hardened Offline-First Service Worker for 较劲 (白纸与琉璃 v9.4 Zero-Clobber Audio Switch Prep + Smart 2-Side Plank Flow + Resilient Timer Chain)
const CACHE_NAME = 'jiaojin-dual-a2fc93ec86';
const CORE_ASSETS = [
  "./index.html",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./favicon-32.png",
  "./assets/c1_e1.jpg",
  "./assets/c1_e1.webp",
  "./assets/c1_e2.jpg",
  "./assets/c1_e2.webp",
  "./assets/c1_e3.jpg",
  "./assets/c1_e3.webp",
  "./assets/c1_e4.jpg",
  "./assets/c1_e4.webp",
  "./assets/c2_e1.jpg",
  "./assets/c2_e1.webp",
  "./assets/c2_e2.jpg",
  "./assets/c2_e2.webp",
  "./assets/c2_e3.jpg",
  "./assets/c2_e3.webp",
  "./assets/c3_e1.jpg",
  "./assets/c3_e1.webp",
  "./assets/c3_e2_row.jpg",
  "./assets/c3_e2_row.webp",
  "./assets/c3_e3.jpg",
  "./assets/c3_e3.webp",
  "./assets/c3_e4a.jpg",
  "./assets/c3_e4a.webp",
  "./assets/c3_e4b.jpg",
  "./assets/c3_e4b.webp",
  "./assets/c4_e1.jpg",
  "./assets/c4_e1.webp",
  "./assets/c4_e2.jpg",
  "./assets/c4_e2.webp",
  "./assets/c4_e3_thrust.jpg",
  "./assets/c4_e3_thrust.webp",
  "./assets/c4_e4.jpg",
  "./assets/c4_e4.webp",
  "./assets/c5_e1.jpg",
  "./assets/c5_e1.webp",
  "./assets/c5_e2.jpg",
  "./assets/c5_e2.webp",
  "./assets/c5_e3.jpg",
  "./assets/c5_e3.webp",
  "./assets/s_biceps.jpg",
  "./assets/s_calf.jpg",
  "./assets/s_chest.jpg",
  "./assets/s_glute.jpg",
  "./assets/s_hamstring.jpg",
  "./assets/s_hipflexor.jpg",
  "./assets/s_lat.jpg",
  "./assets/s_quad.jpg",
  "./assets/s_rear_delt.jpg",
  "./assets/u_bent_row.jpg",
  "./assets/u_bent_row.webp",
  "./assets/u_crunch.jpg",
  "./assets/u_crunch.webp",
  "./assets/u_db_rdl.jpg",
  "./assets/u_db_rdl.webp",
  "./assets/u_floor_press.jpg",
  "./assets/u_floor_press.webp",
  "./assets/u_goblet_squat.jpg",
  "./assets/u_goblet_squat.webp",
  "./assets/u_hammer_curl.jpg",
  "./assets/u_hammer_curl.webp",
  "./assets/u_lunge.jpg",
  "./assets/u_lunge.webp",
  "./assets/u_plank.jpg",
  "./assets/u_plank.webp",
  "./assets/u_pushup.jpg",
  "./assets/u_pushup.webp",
  "./assets/u_stand_ohp.jpg",
  "./assets/u_stand_ohp.webp",
  "./assets/w_arm_chest.jpg",
  "./assets/w_arm_chest.webp",
  "./assets/w_arm_circles.jpg",
  "./assets/w_arm_circles.webp",
  "./assets/w_bw_pullup.jpg",
  "./assets/w_bw_pullup.webp",
  "./assets/w_empty_rdl.jpg",
  "./assets/w_empty_rdl.webp",
  "./assets/w_ext_rot.jpg",
  "./assets/w_ext_rot.webp",
  "./assets/w_heel_squat_bw.jpg",
  "./assets/w_heel_squat_bw.webp",
  "./assets/w_high_knees.jpg",
  "./assets/w_high_knees.webp",
  "./assets/w_knee_bridge.jpg",
  "./assets/w_knee_bridge.webp",
  "./assets/w_leg_swing.jpg",
  "./assets/w_leg_swing.webp",
  "./assets/w_scap.jpg",
  "./assets/w_scap.webp",
  "./assets/w_shoulder_roll.jpg",
  "./assets/w_shoulder_roll.webp",
  "./assets/w_squat_swing.jpg",
  "./assets/w_squat_swing.webp",
  "./assets/w_wrist.jpg",
  "./assets/w_wrist.webp"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate') {
    // Network-First with cache: 'no-cache' so GitHub Pages 10-min HTTP cache never blocks updates!
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((resp) => {
          if (resp && resp.ok && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
          }
          return resp;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Cache-First for immutable visual assets & icons (ignoreSearch bridges ?v= query cache-busters offline)
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.ok && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return resp;
      });
    })
  );
});

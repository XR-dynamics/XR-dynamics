/* XR Dynamics home page: header state and old deep links.
   The old tabbed project catalogue lived on this page; its links (#vehicle,
   #flight-dynamics, ...) now go to the page that holds that project. */
(function () {
  var MOVED = {
    "projects": "#featured", "xr-vr": "xr-projects/", "plugins": "downloads/",
    "robotics": "robotics/", "robogym-ros2": "robotics/", "physical-ai": "robotics/",
    "teleoperation": "robotics/", "dexterous-teleoperation": "robotics/",
    "vehicle": "xr-drive/", "xr-drive": "xr-drive/", "vehicle-rl": "xr-drive/#learning",
    "xr-hand": "xr-hands/", "vr-flight-control": "xr-flight/", "aerospace": "downloads/",
    "vehicle-dynamics": "downloads/#vehicle-dynamics", "sensor-simulation": "downloads/#sensor-simulation",
    "flight-dynamics": "downloads/#flight-dynamics", "vr-drone-cockpit": "downloads/#vr-drone-cockpit",
    "space-station": "downloads/#space-station", "xr-keypad": "downloads/#xr-keypad"
  };
  function route() {
    var h = decodeURIComponent(location.hash.slice(1)), to = MOVED[h];
    if (!to) return;
    if (to.charAt(0) === "#") { var el = document.querySelector(to); if (el) el.scrollIntoView(); }
    else location.replace(to);
  }
  route();
  addEventListener("hashchange", route);

  var hdr = document.getElementById("siteHeader");
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle("solid", scrollY > 40); };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();

/* United, Apparently. - social links row.
   Added 2027-01-01 at the owner's direction: the site displays an icon for every
   platform the publication is active on. Instagram is intentionally excluded.
   YouTube is the company channel (theCR8Fconclave) by design - United, Apparently.
   publishes there as a series rather than on a dedicated channel.
   Destinations: the owner's implementation directory, 2027-01-01.
   To carry the row onto a new issue shell, add one line before </body>:
     <script src="/socials.js"></script>
   The row injects itself: a fixed strip on the entrance screen, and a centred
   strip under the acquisition row inside the book dialog. */
(function () {
  var LINKS = [
    { name: "Facebook", href: "https://www.facebook.com/61598014317391", label: "United, Apparently. on Facebook", path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
    { name: "X", href: "https://x.com/UtdApparently", label: "@UtdApparently on X", path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
    { name: "Bluesky", href: "https://bsky.app/profile/unitedapparently.bsky.social", label: "United, Apparently. on Bluesky", path: "M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z" },
    { name: "Reddit", href: "https://www.reddit.com/user/JeanUnitedApparently/", label: "JeanUnitedApparently on Reddit", path: "M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z" },
    { name: "YouTube", href: "https://www.youtube.com/@cr8fconclave", label: "United, Apparently. on theCR8Fconclave YouTube channel.", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
    { name: "TikTok", href: "https://www.tiktok.com/@united.apparently", label: "United, Apparently. on TikTok", path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
    { name: "Substack", href: "https://unitedapparently.substack.com", label: "United, Apparently. on Substack", path: "M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" }
  ];
  var CSS = ".ua-socials{display:flex;align-items:center;gap:15px}"
    + ".ua-socials a{display:block;width:19px;height:19px;color:#fff0cf;opacity:.6;transition:opacity .18s ease,color .18s ease}"
    + ".ua-socials a:hover,.ua-socials a:focus-visible{opacity:1;color:#ffc35c;outline:none}"
    + ".ua-socials svg{display:block;width:100%;height:100%;fill:currentColor}"
    + ".ua-socials-fixed{position:absolute;left:var(--margin,20px);bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:5}"
    + ".ua-socials-dialog{justify-content:center;margin:4px 0 2px}"
    + "@media (max-width:560px){.ua-socials{gap:12px}.ua-socials a{width:17px;height:17px}"
    + ".ua-socials-fixed{bottom:calc(env(safe-area-inset-bottom,0px) + 124px)}}";

  function build(extraClass) {
    var nav = document.createElement("nav");
    nav.className = "ua-socials " + extraClass;
    nav.setAttribute("aria-label", "United, Apparently. on social media");
    LINKS.forEach(function (l) {
      var a = document.createElement("a");
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = l.label;
      a.setAttribute("aria-label", l.label);
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + l.path + '"/></svg>';
      nav.appendChild(a);
    });
    return nav;
  }

  function init() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    var screen = document.getElementById("screen");
    if (screen && !screen.querySelector(".ua-socials-fixed")) {
      screen.appendChild(build("ua-socials-fixed"));
    }
    var acq = document.querySelector("#book #acq");
    if (acq && acq.parentNode && !acq.parentNode.querySelector(".ua-socials-dialog")) {
      acq.parentNode.insertBefore(build("ua-socials-dialog"), acq.nextSibling);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

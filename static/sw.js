"use strict";
/* Service worker de l'outil billet — ne met en cache que l'outil lui-même.
   Le reste du blog passe toujours directement par le réseau. */
var CACHE = "billet-v1";
var ROOT = "/voyages/";
var ASSETS = [ROOT + "billet.html", ROOT + "manifest-billet.webmanifest", ROOT + "icon-billet.svg"];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE)
      .then(function(c){ return c.addAll(ASSETS); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys()
      .then(function(ks){
        return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
      })
      .then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  var p = url.pathname;
  if (p === ROOT + "billet.html"){
    /* En ligne : toujours la version fraîche (puis mise en cache).
       Hors ligne : version en cache. */
    e.respondWith(
      fetch(e.request).then(function(r){
        var cp = r.clone();
        caches.open(CACHE).then(function(c){ c.put(ROOT + "billet.html", cp); });
        return r;
      }).catch(function(){
        return caches.match(ROOT + "billet.html");
      })
    );
  } else if (p === ROOT + "icon-billet.svg" || p === ROOT + "manifest-billet.webmanifest"){
    e.respondWith(
      caches.match(e.request).then(function(m){ return m || fetch(e.request); })
    );
  }
  /* Tout le reste : le navigateur fait son travail habituel, rien n'est intercepté. */
});

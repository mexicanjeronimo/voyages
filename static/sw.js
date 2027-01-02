"use strict";
/* Service worker de l'outil billet — ne met en cache que l'outil lui-même.
   Le reste du blog passe toujours directement par le réseau. */
var CACHE = "billet-v5";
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
        return Promise.all(ks.filter(function(k){ return k !== CACHE && k !== "billet-share"; }).map(function(k){ return caches.delete(k); }));
      })
      .then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  var url0 = new URL(e.request.url);
  if (e.request.method === "POST" && url0.origin === self.location.origin && url0.pathname === ROOT + "billet.html"){
    /* Photos partagées depuis la galerie Android (Partager → Billet). */
    e.respondWith(
      e.request.formData().then(function(fd){
        var photos = fd.getAll("photos").filter(function(f){ return f && f.size > 0; });
        return caches.delete("billet-share").then(function(){
          return caches.open("billet-share").then(function(c){
            var chain = Promise.resolve();
            photos.forEach(function(f, i){
              chain = chain.then(function(){
                return c.put("share-" + (i < 10 ? "0" : "") + i,
                  new Response(f, { headers: { "Content-Type": f.type || "image/jpeg" } }));
              });
            });
            return chain.then(function(){ return photos.length; });
          });
        });
      }).then(function(n){
        return Response.redirect(self.registration.scope + "billet.html?share=" + n, 303);
      }).catch(function(){
        return Response.redirect(self.registration.scope + "billet.html", 303);
      })
    );
    return;
  }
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
  } else if (p === ROOT + "manifest-billet.webmanifest"){
    /* Manifeste : toujours frais d'abord (c'est lui qui declare le partage de photos),
       cache en secours hors ligne. */
    e.respondWith(
      fetch(e.request).then(function(r){
        var cp = r.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, cp); });
        return r;
      }).catch(function(){
        return caches.match(e.request);
      })
    );
  } else if (p === ROOT + "icon-billet.svg"){
    e.respondWith(
      caches.match(e.request).then(function(m){ return m || fetch(e.request); })
    );
  }
  /* Tout le reste : le navigateur fait son travail habituel, rien n'est intercepté. */
});

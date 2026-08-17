/* =========================================================
   LEARN WITH UNIQUE EDUCATE
   SERVICE WORKER
========================================================= */

const CACHE_NAME = "unique-educate-v3";


/* =========================================================
   APP FILES
========================================================= */

const APP_FILES = [
    
    "./",
    
    "./index.html",
    
    "./home.html",
    
    "./class-groups.html",
    
    "./classes.html",
    
    "./notes.html",
    
    "./test.html",
    
    "./profile.html",
    
    "./style.css",
    
    "./manifest.json",
    
    "./icon-192.1.png",
    
    "./icon-512.1.png"
    
];


/* =========================================================
   INSTALL
========================================================= */

self.addEventListener(
    "install",
    function(event) {
        
        event.waitUntil(
            
            caches
            .open(CACHE_NAME)
            
            .then(
                function(cache) {
                    
                    return cache.addAll(
                        APP_FILES
                    );
                    
                }
            )
            
        );
        
        self.skipWaiting();
        
    }
);


/* =========================================================
   ACTIVATE
========================================================= */

self.addEventListener(
    "activate",
    function(event) {
        
        event.waitUntil(
            
            caches
            .keys()
            
            .then(
                function(cacheNames) {
                    
                    return Promise.all(
                        
                        cacheNames.map(
                            function(cacheName) {
                                
                                if (
                                    cacheName !== CACHE_NAME
                                ) {
                                    
                                    return caches.delete(
                                        cacheName
                                    );
                                    
                                }
                                
                            }
                        )
                        
                    );
                    
                }
                
            )
            
        );
        
        self.clients.claim();
        
    }
);


/* =========================================================
   FETCH
========================================================= */

self.addEventListener(
    "fetch",
    function(event) {
        
        event.respondWith(
            
            caches
            .match(
                event.request
            )
            
            .then(
                function(cachedResponse) {
                    
                    if (
                        cachedResponse
                    ) {
                        
                        return cachedResponse;
                        
                    }
                    
                    
                    return fetch(
                        event.request
                    );
                    
                }
                
            )
            
        );
        
    }
);
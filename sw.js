// Define o nome do cache para a aplicação
const CACHE_NAME = 'barbearia-premium-v1';

const urlsToCache = [
    '/',
    '/index.html',
    'script.js',
    'https://cdn.tailwindcss.com',
    'https://cdnjs.cloudflare.com/arjax/libs/font-awesome/6.0.0/css/all.min.css'
];


self.addEventListener('install', event =>{
    event.waitUntill(
        caches.open(CACHE_NAME)
        .then(cache =>{
            console.log('Cache opened');
            // Adiciona todas as URLs da lista ao cache.
            return cache.addAll(urlsToCache)
        })
    )
})

.addEventListener('fetch', event =>
{
    event.respondWith(
        caches.match(event.request)
        .then(response =>{
            return response || fetch(event.request);
        }
    )
    )
}
);


self.addEventListener('active',event =>{
    event.waitUntill(
        caches.keys().then(cacheNomes => {
            return Promisse.all(
                cacheNames.map(cacheNomes =>{
                    if(cacheNomes !== CACHE_NAME){
                        console.log('Deleting old cache:',
                            cacheName);
                            return caches.delete(cacheName)
                    }
                    }
                )
            
            )
        })
    )
}
)

self.addEventListener('sync', event => {
    if (event.tag === 'background-sync'){
        event.waitUntill(doBackgroundSync());
    }
});

function doBackgroundSync() {
    console.log('Background sync triggered');
    return Promise.resolve();
}

self.addEventListener('push', event =>{
    const options ={
        body: event.data ? event.data.text() : 'Nova notificação da Barbearia Premium',
        icon: '/icon-192x192.png',
        badge: '/badge-72x72.png',
        vibrate: [100,50,100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey:1

        },
        actions: [
            {
                action: 'explore',
                title : 'Var Agendamento',
                icon: '/check-icon.png'
            },
            {
                action: 'close',
                title: 'Fechar',
                icon: '/close-icon.png'
        
                },
            ]
    };
        event.waitUntill(
            self.ServiceWorkerRegistration.showNotification('Barbearia Premium',options)

        )

})

if(event.action === 'explore') {
    event.waitUntill(
        clients.openWindow('/')
    );
}
/*globals importScripts:true, self:true */
importScripts('/dist/localforage.js');

// Creates every store at once, then writes to and reads from each of them.
self.addEventListener(
    'message',
    function(e) {
        Promise.all(
            e.data.storeNames.map(function(storeName) {
                var store = localforage.createInstance({
                    name: e.data.name,
                    storeName: storeName,
                    driver: e.data.driver
                });
                return store.setItem('key', storeName).then(function() {
                    return store.getItem('key');
                });
            })
        ).then(
            function(values) {
                self.postMessage({ values: values });
            },
            function(err) {
                self.postMessage({ error: String(err) });
            }
        );
    },
    false
);

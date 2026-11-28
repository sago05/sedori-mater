// 売れた推定リサーチ用：何も保存しない（常に最新を取りにいく）
// 親フォルダのせどりメーター用のキャッシュが、このページとデータに効かないようにするためのもの
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

# Test środowiska automatu (21.12.2026)

- (a) Konektor Buffer: TAK. list_channels dla org 6afaef68c358d3a4df439e0f widzi IG, TikTok, YouTube (wszystkie połączone).
- (b) create_post saveToDraft z wideo {video:{url}} na kanale YT: TAK, bez pytania o zgodę; szkic usunięty (delete_post OK).
- (c) env.md istnieje; GEMINI_API_KEY: tak, ELEVENLABS_API_KEY: tak, ELEVENLABS_API_KEY_OLD: tak, BUFFER_API_KEY_FB: tak.
- (d) api.buffer.com (HTTP 401 bez klucza = odpowiada), api.elevenlabs.io (404 = odpowiada), generativelanguage.googleapis.com (404 = odpowiada).
- Uwaga: Buffer rateLimit credits balance 0 (limity dzienne OK).

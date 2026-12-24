import json, urllib.request
env = dict(l.strip().split('=', 1) for l in open('/mnt/project-files/knowledge/env.md') if '=' in l)
key = env['BUFFER_API_KEY_FB']
q = """mutation($input: CreatePostInput!) { createPost(input: $input) { __typename ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }"""
inp = {"text": "Roman ballista springs were twisted from hair, and engineers tuned them like a guitar 🎶 Here's how hair throws rocks. How It Works #30",
       "channelId": "6afc92c0ece6dfde5ffb0aa8", "schedulingType": "automatic", "mode": "shareNow",
       "metadata": {"facebook": {"type": "reel"}},
       "assets": [{"video": {"url": "https://raw.githubusercontent.com/Gromiasty/shorts-media/main/hair_ballista/final/hair_ballista_short_9x16.mp4"}}]}
r = urllib.request.Request("https://api.buffer.com", json.dumps({"query": q, "variables": {"input": inp}}).encode(), {"Authorization": "Bearer " + key, "Content-Type": "application/json"})
try: print(urllib.request.urlopen(r, timeout=60).read().decode()[:800].replace(key, '***'))
except Exception as e: print('ERR', getattr(e, 'read', lambda: b'')().decode()[:800].replace(key, '***'), str(e).replace(key, '***'))

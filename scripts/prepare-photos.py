"""Verify and install the unmodified original photos from the versioned release ZIP."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
archive = Path(sys.argv[1])
expected = 'ac5f0c0a3a02911120f439ea2c5b5dd57b847b9ac4f4d8a7058d1a036b013d7f'
if hashlib.sha256(archive.read_bytes()).hexdigest() != expected:
    raise SystemExit('Original photo archive checksum mismatch')
catalog = (root / 'dist/photos.js').read_text(encoding='utf-8')
photos = json.loads(catalog.split('=', 1)[1].strip().removesuffix(';'))
with zipfile.ZipFile(archive) as source:
    names = {Path(item.filename).name: item for item in source.infolist() if not item.is_dir()}
    for photo in photos:
        data = source.read(names[photo['name']])
        if hashlib.sha256(data).hexdigest() != photo['sha256']:
            raise SystemExit('Original checksum mismatch: ' + photo['name'])
        dest = root / 'dist' / photo['src']
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
print(f'Verified and installed {len(photos)} unmodified original photos.')

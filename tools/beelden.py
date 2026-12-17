# Maakt de beelden voor het spel uit de downloads (Poly Haven, CC0): python3 -I tools/beelden.py
from PIL import Image, ImageFilter, ImageEnhance
Image.MAX_IMAGE_PIXELS = None
D = '/tmp/beleg-dl/ph/'; U = 'assets/beeld/'
lucht = Image.open(D + 'lucht.jpg')  # 8192x4096, horizon op 2048
lucht.crop((4200, 250, 8192, 2048)).resize((2048, 924), Image.LANCZOS).save(U + 'lucht.jpg', quality=82)
for bron, naam in [('brown_mud_03', 'aarde'), ('rocks_ground_05', 'rots')]:
    im = Image.open(D + bron + '.jpg').convert('RGB').resize((512, 512), Image.LANCZOS)
    im.save(U + naam + '.jpg', quality=85)
print('klaar')

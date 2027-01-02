# Beginschermen voor de tv inpakken (na start_tv.sh): tv/start_{nl,en}[_z].jpg. De bovenste strook valt buiten de lucht van de scène; die vullen we met de lucht eronder.
from PIL import Image,ImageFilter
B='/root/data/burenruzie-bron/me/uit/start_tv_'; N='/root/apps/burenruzie/tv/start_'
for t in('nl','en'):
    for z in('','_z'):
        try: i=Image.open(B+t+z+'.png').convert('RGB')
        except FileNotFoundError: print('nog niet',t+z); continue
        i.paste(i.crop((0,27,1920,31)).resize((1920,1),Image.BOX).filter(ImageFilter.BoxBlur(6)).resize((1920,28)),(0,0)); i.save(N+t+z+'.jpg',quality=88); print(t+z)

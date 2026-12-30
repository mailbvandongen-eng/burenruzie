import sys; bron=open('/root/data/burenruzie-bron/me/prod.py').read(); exec(bron[:bron.index('for w in WIEN:')])
for w in('truus','greet','appie','sjonnie','f01','f02','f03','f04','f05','f06'):
    armen(w,'kaars1'); foto(f'{w}_a1',384,256,3.6,-.12); armen(w,'kaars'); foto(f'{w}_a3',384,256,3.6,-.12); print('KLAAR',w,flush=True)

#!/bin/bash
# Haal een model van Poly Pizza: tools/polypizza.sh <id> <naam>  → /root/data/burenruzie-bron/pp/<naam>.glb + .jpg + bron.txt
id=$1; naam=$2; D=/root/data/burenruzie-bron/pp; h=$(mktemp)
curl -s -A "Mozilla/5.0" "https://poly.pizza/m/$id" -o $h
glb=$(grep -oE 'https://static\.poly\.pizza/[0-9a-f-]+\.glb' $h | head -1)
curl -s -A "Mozilla/5.0" -o $D/$naam.glb "$glb"; curl -s -A "Mozilla/5.0" -o $D/$naam.jpg "${glb%.glb}.jpg"
titel=$(grep -oE '<title>[^<]*' $h | sed 's/<title>//'); lic=$(grep -oE 'CC0 1.0|CC-BY 3.0|CC-BY 4.0' $h | head -1)
maker=$(grep -oE 'href="/u/[^"]+"' $h | head -1 | sed 's#href="/u/##; s#"##')
echo "$naam | $titel | maker: $maker | $lic | https://poly.pizza/m/$id" | tee -a $D/bronnen.txt

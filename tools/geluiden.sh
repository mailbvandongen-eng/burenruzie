#!/bin/bash
# Knipt de gedownloade geluiden op maat naar assets/geluid (mp3, werkt op iPhone).
FF=/root/tools/ffmpeg-npm/node_modules/@ffmpeg-installer/linux-x64/ffmpeg
FS=/tmp/beleg-dl/fs; KN=/tmp/beleg-dl/kenney; UIT=$(dirname $0)/../assets/geluid
mkdir -p $UIT
knip() { # bron naam max_sec [extra-filter]
  $FF -v error -y -i "$1" -af "silenceremove=start_periods=1:start_threshold=-45dB,atrim=0:$3,afade=t=out:st=$(python3 -c "print($3*0.8)"):d=$(python3 -c "print($3*0.2)")${4:+,$4},loudnorm=I=-16:TP=-1.5" -ac 1 -ar 44100 -b:a 96k "$UIT/$2.mp3"
}
knip $FS/boog.mp3 boog 1.0
knip $FS/pijl.mp3 pijl 0.6
knip $FS/pijlhout.mp3 pijlhout 1.0
knip $FS/katapult.mp3 katapult 2.6
knip $FS/inslag.mp3 inslag 1.6
knip $FS/knal.mp3 knal 2.6
knip $FS/plof.mp3 plof 0.6
knip $FS/plons.mp3 plons 1.8
knip $FS/val.mp3 val 1.2
knip $FS/juich.mp3 juich 6
knip $FS/klang.mp3 klang 1.0
knip $FS/vuur.mp3 vuur 3
knip $FS/au1.mp3 au1 0.6
knip $FS/au2.mp3 au2 0.6
knip $FS/au3.mp3 au3 0.6
knip $FS/hoorn.mp3 hoorn 4
knip $KN/rpg-audio/Audio/handleCoins.ogg munten 1.2
knip $KN/rpg-audio/Audio/creak1.ogg kraak 1.2
knip $KN/impact-sounds/Audio/impactMining_000.ogg steen 0.8
knip $KN/impact-sounds/Audio/footstep_grass_000.ogg stap1 0.4
knip $KN/impact-sounds/Audio/footstep_grass_001.ogg stap2 0.4
knip $KN/rpg-audio/Audio/cloth1.ogg doek 0.6
# Sfeer: 48 s uit het midden, zacht in en uit zodat hij rond kan lopen
$FF -v error -y -ss 30 -t 48 -i $FS/sfeer.mp3 -af "afade=t=in:d=1.5,afade=t=out:st=46.5:d=1.5,loudnorm=I=-24" -ac 2 -ar 44100 -b:a 96k $UIT/sfeer.mp3
ls -la $UIT | awk '{print $5, $9}'

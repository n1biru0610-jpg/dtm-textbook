#!/bin/bash
# VOICEVOXで書き出したwav（台本の順）を voice/<ID>_<n>.mp3 にする
# 使い方: _dev/tools/zv_import.sh <書き出しフォルダ> <出力先> 1-1_0 1-1_1 1-2_0 ...
src="$1";out="$2";shift 2;mkdir -p "$out"
mapfile -t F < <(ls "$src"/*.wav | sort)
[ ${#F[@]} -eq $# ] || { echo "数が合わない: wav ${#F[@]} / ID $#"; exit 1; }
i=0;for id in "$@"; do ffmpeg -v error -y -i "${F[$i]}" -af "loudnorm=I=-16:TP=-1.5" -ac 1 -b:a 96k "$out/$id.mp3" && echo "$id <- $(basename "${F[$i]}")";i=$((i+1));done

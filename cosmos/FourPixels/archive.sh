set -eu
d=../video-archive
mkdir -p $d/FourPixels
for f in FourPixels.mp4 FourPixels-no-music.mp4 FourPixels-cover.jpg FourPixels.srt Notes.md; do ln "$f" "$d/FourPixels/$f";done
ln FourPixels.mp4 "$d/final/FourPixels.mp4"
ln FourPixels-no-music.mp4 "$d/no-music/FourPixels-no-music.mp4"
cat >>$d/README.md <<'END'

FourPixels — «Четыре пикселя», SCP-096. 90 планов, 60,8 с. Обе версии с титрами и эффектами, без диктора из-за ограничения ElevenLabs. Подробности и атрибуция в FourPixels/Notes.md.
END
cat >>../PROJECT_MEMORY.md <<'END'

## FourPixels

Новая тема пользователя вне списка, SCP-096. Сохранены гравюра по присланному фото без жёлтого кольца, три листа гравюр, сценарий, субтитры и проект Canvas в FourPixels/. В финале возвращается та же гора с условным увеличением. До появления исходников trio использован отдельный рендерер. Общий музыкальный сигнал извлечён из трёх пар версий эталонов. Для проверки использовать build/check.json.

Оба монтажа пока без речи. Пользователь разрешил обычную генерацию озвучки Arcades без повторного согласования стоимости дублей. ElevenLabs заблокировал Free Tier, дубли не сгенерированы. При доступе к разрешённой озвучке взять voice.txt, проверить произношение, привязать монтаж и титры к речи. Не менять голос самостоятельно. Публикация не запрошена.
END

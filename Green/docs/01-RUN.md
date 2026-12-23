# 01. С чистой машины до первого кадра

## Окружение
Рабочая платформа — Linux x86_64 с Bash, GNU sed, Node 24, npm, Python 3.12, FFmpeg с libx264 и FFprobe. Для максимальной близости используй Node 24.22.3, @napi-rs/canvas 1.2.1, Python 3.12.14 и FFmpeg 7.1.5. Внешний GPU не нужен. Выдели несколько свободных гигабайт под зависимости и рабочие копии. Сама папка меньше. В установке нужен доступ к реестрам npm и PyPI или заполненный кеш. Lock-файл фиксирует версии и хеши npm. Python фиксирует основные версии, системные кодеки зависят от окружения.

Из родительского каталога на Linux

    unzip Cosmos-Green.zip
    cd Green
    sha256sum -c SHA256SUMS
    node -v
    ffmpeg -hide_banner -encoders | grep libx264
    ffprobe -version
    fc-match 'Liberation Serif:style=Bold'
    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -r requirements.txt
    (cd FourPixels && npm ci --ignore-scripts)
    bash tests/smoke.sh

Отдельный проект studio регистрирует оба шрифта явно. Исторический FourPixels регистрирует heavy.ttf, но обращается к Liberation Serif по системному имени. Если fc-match вернул другое семейство, установи приложенный шрифт в пользовательский каталог и обнови кеш.

    mkdir -p ~/.local/share/fonts
    cp studio/LiberationSerif-Bold.ttf ~/.local/share/fonts/
    fc-cache -f
    fc-match 'Liberation Serif:style=Bold'

Тест генерирует технический пример длительностью 98 кадров, сравнивает его первый PNG с образцом, проверяет разметку и собирает два MP4 на синусоидах. Звук в этом тесте синтетический. Если PNG расходится, проверь версии библиотек, системный шрифт и его реальный вес. Сравни изображения визуально перед решением об отклонении. Не меняй контрольный PNG для обхода теста.

## Три независимых запуска

    bash studio/demo.sh studio/demo.json ../test-five
    bash studio/rebuild.sh ../test-original
    bash studio/arcades.sh ../test-arcades

1. Первый создаст first.png, board.jpg и silent.mp4. Сравни tests/demo/board.jpg и references/Krakatau/stills/f0000.png. Геометрия сюжетно похожа. В первой сцене примера ухо выгравировано на плите, а в эталоне нарисовано отдельно. При двух разных рисунках буквального совпадения быть не может.
2. Второй перенесёт исходники в новый каталог, пересчитает 90 подписей по историческому алгоритму, возьмёт готовые M4A из build и запустит сборку 1 824 кадров. Оба результата без голоса. Для теста требуется новый путь.
3. Третий перестроит метки 90 планов по SRT из озвученной ветки. Проверит текст каждой группы, непрерывность и предел 30 кадров. Расчётный конец 1 765. Запишет final.mp4, no-music.mp4, FourPixels.srt, shots.json и build/board.jpg. Использует уже готовые миксы из референса. Смена картинки под готовую речь сохраняет групповые тайминги. Для точного показа каждого слова потребуются дополнительно метки слов.

Скрипты 2 и 3 рисуют видео сериями по 22 плана. Между сериями запускается чистый Node. Внутри потока остаётся абсолютный номер кадра F. Отдельно в каждом процессе готовится начальная картинка для финальной петли. FFmpeg получает непрерывный RGBA без промежуточного сжатия. При нехватке памяти закрой другие рендеры. Для совсем короткого теста запусти только первый пример. Не запускай две сборки в одну папку.

## Переход на новую историю

    mkdir -p ../Episode/art
    cp FourPixels/art{0,1,2}.png ../Episode/art/
    sed 's@../FourPixels/art@art/art@g' studio/demo.json > ../Episode/episode.json
    bash studio/demo.sh ../Episode/episode.json ../Episode/build
    NODE_PATH="$PWD/FourPixels/node_modules" node studio/scene.js ../Episode/episode.json ../Episode/cutouts tiles

Пути sheets считаются от расположения JSON. Порядок листов задаёт номера. Вариант tiles рисует все отдельные PNG без засветки, видео не создаёт. Сначала поставь новую историю в JSON, затем сделай собственные функции отрисовки предметов. В копии studio/scene.js сохрани корректные пути к шрифтам и canvas. Для длинного проекта разбей список планов по актам, начальный F каждого акта смести на сумму предыдущих n. Пример studio/demo.sh рассчитан на короткие пробы.

## Где искать функции исходного конвейера

| Старая роль из правил | Доступный аналог | Как применять |
|---|---|---|
| base.jsfrag, tiles.py | FourPixels/film.js до const acts, studio/scene.js, tiles.json | Инициализация, вырезание, свет и композиция |
| fx.jsfrag, scenes.jsfrag, тематические jsfrag | film.js, render(o,j) и новый draw в scene.js | Бери операции по одной, не переноси условия с номерами чужих планов |
| assemble.sh, end.jsfrag | Одна JS-программа с go(), новая программа run() | Конкатенация не требуется |
| test.sh | board в film.js и studio/demo.sh | Отдельный PNG, монтажный лист и черновая анимация |
| recognize.py, edit.py | studio/recognize.py, align.py и ручная правка речи | Отдельно установи Vosk и модель, не используй старый расчёт по символам для речи |
| mix.py | FourPixels/mix.py для синтеза, studio/mux.sh для трёх дорожек | Замени все номера ударов и число кадров |
| render.sh, qa.sh, verify.py | studio/rebuild.sh, arcades.sh, qa.py, FourPixels/verify.py | Последний жёстко настроен на 1 824 кадра |
| extras.sh, build.sh | команды главы 04 и собственный манифест выпуска | Проверяй состав финальной папки вручную |

Вне этого набора старые имена файлов обозначают исторические точки входа. Упомянутые в history пути могут отсутствовать.

## Точная выборка

    ffmpeg -v error -i references/Arkhipov/Arkhipov.mp4 -vf "select=eq(n\,54)" -frames:v 1 ../F0054.png
    ffmpeg -v error -ss 1.4 -t 0.8 -i references/Arkhipov/Arkhipov.mp4 -vf "setpts=4*PTS" -an ../slow.mp4
    ffprobe -v error -show_streams -of json references/Krakatau/Krakatau.mp4

Команда с select декодирует с начала. Так номер относится к фактическому кадру. Четырёхкратное замедление нужно для анализа формы стыка. Синхронизацию оценивай на обычной скорости.

# Bitra Remotion — məhsul reels şablonları

9:16, 30 fps, musiqisiz: ElevenLabs səsi (IVMb, eleven_v4, az) + söz-söz altyazı + SFX + son kart.

## Yeni məhsul üçün video
1. `public/products/<slug>/img/` qovluğuna şəkilləri qoyun (yüksək keyfiyyətli, rəsmi).
2. `public/products/<slug>/spec.json` yazın (nümunə: `ldnio-y2`):
   - `lines` — səs mətni (`say`). Brend adları bir söz kimi oxunsun deyə səsdə `LDNIO` yazın,
     altyazıda düzgün görünməsi üçün `"show": {"LDNIO": "LDNIO"}`.
   - `scenes` — hər cümləyə bir səhnə (`line` = cümlə nömrəsi).
3. Render: `./render.sh <slug> bitra` (və ya `notepal`) → `out/bitra-<slug>.mp4`

## Səhnə növləri
| type | nə edir | əsas sahələr |
|---|---|---|
| `hook` | qaranlıq ekran, böyük yazı, istəyə görə işıq parıltısı | `big`, `small`, `flash` |
| `product` | ağ fonlu məhsul şəkli zoom + çiplər, sözdə başqa şəklə keçid | `image`, `chips`, `swap{atWord,image,chips}` |
| `glow` | ekran qaralır, kəsilmiş məhsul "yanır" | `image` (PNG), `onWord`, `chips` |
| `photo` | tam ekran foto, yavaş zoom | `image`, `chips`, `bg` |
| `grid` | 2×2 foto şəbəkəsi, Azərbaycanca etiketlər sözlə yanır | `image`, `labels[{text,atWord}]` |
| `levels` | düymə basılır, parlaqlıq 3 pillə | `image`, `bg`, `atWord`, `chips` |
| `counter` | böyük rəqəm sayğacı | `value`, `decimals`, `unit`, `sub` |
| `end` | son kart: qiymət + WhatsApp | `image`, `product`, `price` (null → "Qiymət üçün yaz"), `priceWord`, `waWord` |

Çip: `{"text": "...", "pos": "tl|tr|bl|br|tc", "style": "orange|dark|blue|light", "atWord": 2}`

## Qaydalar
Qiymət yalnız pərakəndə; "Topdan" heç vaxt. Qadın üzü göstərilmir. Musiqi yoxdur.

## Qeyd
`render.sh` bulud mühitində quraşdırılmış Chrome-dan istifadə edir; kompüterinizdə Remotion öz Chrome-unu endirir.
Remotion lisenziyası: fərdi şəxslər və ≤3 işçili şirkətlər üçün pulsuz.

## Səs yazıları
Hər cümlənin səsi `public/products/<slug>/vo/rawNN.json` faylında saxlanır və GitHub-a yüklənir.
Mətn dəyişməyibsə, `voice.py` köhnə (bəyənilmiş) yazını işlədir, səs yenidən yaradılmır.
Bir cümlənin səsini bəyənmədinizsə, onun `rawNN.json` faylını silin və `python3 scripts/voice.py <slug>` işlədin.

# quant202602 — AI video production portfolio

The portfolio site for **quant202602**: a 66-second showreel and three end-to-end AI-produced concept ads.

**▶ Live site: https://quant202602.github.io/**

## What is on the page
| Section | Content |
|---|---|
| Reel | 66-second showreel, 1920×1080, 25 fps, H.264/AAC, original 170 BPM bed |
| Case study 01 | **SÉLUNE PARIS** — Nocturne Repair Serum, 30.03 s, 21 shots; English or Mandarin synthetic voice-over |
| Case study 02 | **CRISPA** — Lime & Sea Salt sparkling water, 20 s master + 3 × 15 s 9:16 hooks (A/B/C) |
| Case study 03 | **STILLFORM FOLD 08** — folding glass wall film, 52.54 s; English or Chinese captions |
| Process | Four-step pipeline and typical deliverables |
| Contact | Links to the GitHub profile (`https://github.com/quant202602`) |

All three films are self-initiated **spec concepts**. Brands, products, people, numbers and claims are fictional. Images, video, voices and music are AI-generated or synthesized.

## How it works
| Piece | Role |
|---|---|
| `index.html` | Semantic page markup, one page, no framework |
| `assets/styles.css` | Self-hosted fonts (`Archivo`, `Instrument Serif`, `JetBrains Mono`, SIL OFL), layout and responsive rules |
| `assets/app.js` | Play overlays, one-video-at-a-time rule, language switches, 9:16 hook tabs, scroll reveal |
| `assets/img/` | Posters, work thumbnails, social card (`og.jpg`), favicon |
| GitHub Release `v1` | Streams the reel and all film masters/cuts from GitHub's release CDN with HTTP Range requests |

Videos live as GitHub **Release assets** (2 GiB per-file limit) instead of in the repository (100 MiB per-file limit), so the repo stays small while GitHub's CDN serves the stream. Every file has `+faststart`, so playback can begin before the full file downloads.

## Release assets (`v1`)
| Asset | Spec |
|---|---|
| `reel_quant202602_66s.mp4` | 1920×1080, 25 fps, 66.00 s, 1650 frames; H.264 CRF 15 + AAC 256 kb/s; −17.2 LUFS, true peak −2.7 dBFS |
| `selune_30s_master_v6_us_female.mp4` | 1920×1080, 29.97 fps, 30.03 s; English synthetic voice-over |
| `selune_30s_master_v8_zh_female.mp4` | Same picture; Mandarin synthetic voice-over |
| `crispa_20s_master_v4.mp4` | 1920×1080, 25 fps, 20.00 s; 12 shots; English copy + voice |
| `crispa_15s_9x16_hookA_v4.mp4` | 1080×1920, 15.00 s; hook A "Plain water is boring." |
| `crispa_15s_9x16_hookB_v4.mp4` | 1080×1920, 15.00 s; hook B "Crack it open." |
| `crispa_15s_9x16_hookC_v4.mp4` | 1080×1920, 15.00 s; hook C "Lime. Sea salt." |
| `stillform_fold_08_52s_en.mp4` | 960×544, 24 fps, 52.54 s; English captions; no voice-over |
| `stillform_fold_08_52s_zh.mp4` | Same picture; Chinese captions; no voice-over |

## Related project pages
* SÉLUNE (Mandarin cut): https://quant202602.github.io/selune-nocturne-30s-zh/
* CRISPA (20 s master): https://quant202602.github.io/crispa-sparkling-water-20s/
* STILLFORM (Chinese cut): https://quant202602.github.io/stillform-fold-08-52s/

## Local preview
```bash
cd downloads/portfolio/site
python3 -m http.server 8080 --bind 127.0.0.1
# open http://127.0.0.1:8080/
```

## Notes
* The contact button points to the GitHub profile. Replace it with an email address or Upwork profile when one is ready to share.
* The reel was built by `downloads/portfolio/build/` (`make_cards.py`, `make_audio.py`, `build_reel.py`). Fonts are SIL Open Font License; license texts are in `assets/fonts/`.

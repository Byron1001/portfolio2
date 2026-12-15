# compiled-spec.md — Byron Neaw Portfolio

## Design Tokens
```
--bg:           #F9F9F7
--bg-alt:       #F2F2EF
--white:        #FFFFFF
--ink:          #0D0D0D
--ink-muted:    #666666
--ink-faint:    #AAAAAA
--accent:       #0052FF
--accent-soft:  rgba(0,82,255,0.07)
--border:       rgba(0,0,0,0.09)
--border-mid:   rgba(0,0,0,0.16)
--font-sans:    'Space Grotesk'
--font-serif:   'Cormorant Garamond'
--font-mono:    'IBM Plex Mono'
--section-padding: 8rem 5vw
--transition:   0.3s cubic-bezier(0.25,0.46,0.45,0.94)
```

## Entrance Map
1. **Clip wipe** `clipPath: inset(0 100% 0 0)` → Hero name, section heading reveals
2. **Scale-in** `scale: 0.95, opacity: 0` → About statement
3. **Row wipe** `clipPath: inset(0 100% 0 0)` staggered → Skills rows
4. **Blur-fade** `opacity: 0, filter: blur(4px), y: 10` staggered → Projects rows, Contact

## External Library Decision
- GSAP 3 + ScrollTrigger: scroll-based reveals (clip, scale, blur-fade)
- No Three.js, no Lottie, no heavy libraries
- All animation subordinate to white-void visual thesis

## Interaction Budget per Page
- Home: 1 heavy (GSAP load timeline with 5 sequential steps)
- About: 1 (scale-in statement) + 1 (stagger details) = within budget
- Skills: 1 (row wipe stagger)
- Projects: 1 (blur-fade stagger) + hover state interaction
- Contact: 1 (clip wipe heading)

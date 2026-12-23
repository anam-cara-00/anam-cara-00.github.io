<script>
    let { data } = $props();

    const shapes = ['portrait', 'square', 'tall', 'landscape'];
    const columns = $derived.by(() => {
        const thumbnails = data.thumbnails.length
            ? data.thumbnails
            : ['/images/rewind-2026/angryguy.png'];
        const imagesPerColumn = Math.max(8, Math.ceil(thumbnails.length / 5));

        return Array.from({ length: 5 }, (_, columnIndex) =>
            Array.from({ length: imagesPerColumn }, (_, imageIndex) => ({
                src: thumbnails[
                    (columnIndex + imageIndex * 5) % thumbnails.length
                ],
                shape: shapes[(columnIndex + imageIndex) % shapes.length]
            }))
        );
    });
</script>

<svelte:head>
    <title>Andrea Rewind 2026</title>
    <meta
        name="description"
        content="Un año de memes, sonidos y recuerdos de Andrea."
    />
</svelte:head>

<main
    class="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-5 py-12 text-white"
>
    <div aria-hidden="true" class="masonry-wall">
        {#each columns as column, columnIndex}
            <div
                class="masonry-column {columnIndex % 2 === 1 ? 'reverse' : ''}"
            >
                <div class="masonry-track">
                    {#each [0, 1] as copy}
                        <div class="masonry-set">
                            {#each column as image, imageIndex}
                                <div class="masonry-card {image.shape}">
                                    <img
                                        src={image.src}
                                        alt=""
                                        draggable="false"
                                        loading={copy === 0 ? 'eager' : 'lazy'}
                                        style={`object-position: center ${imageIndex % 2 === 0 ? '35%' : '65%'}`}
                                    />
                                </div>
                            {/each}
                        </div>
                    {/each}
                </div>
            </div>
        {/each}
    </div>

    <a
        href="/andrea-rewind/rewind"
        aria-label="Andrea Rewind 2026: ver el rewind"
        class="intro-panel group relative z-10 mx-auto block w-full max-w-4xl cursor-pointer rounded-[2rem] border border-white/15 bg-[#222222] px-6 py-10 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#2d2d2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-12 sm:py-14"
    >
        <span
            aria-hidden="true"
            class="pointer-events-none absolute top-6 right-6 scale-50 text-3xl opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 sm:top-8 sm:right-8 sm:text-4xl"
        >
            🔊
        </span>
        <h1
            class="text-5xl leading-[0.95] font-black tracking-tight sm:text-8xl lg:text-9xl"
        >
            Andrea<br />
            <span
                class="block bg-gradient-to-r from-orange-300 via-orange-400 to-amber-500 bg-clip-text text-transparent"
            >
                <span
                    class="mb-1 block text-[0.27em] font-semibold tracking-[0.12em] text-orange-200"
                >
                    (Soniditos)
                </span>
                Rewind
            </span>

            <span
                class="mt-3 block text-xl font-bold tracking-[0.5em] text-white/70 sm:text-2xl"
            >
                2026
            </span>
        </h1>

        <span
            class="mt-8 inline-flex items-center gap-3 rounded-xl border border-orange-300/70 bg-transparent px-10 py-5 text-base font-extrabold text-orange-200 transition duration-300 group-hover:border-orange-200 group-hover:bg-white/5"
        >
            Ver el rewind
            <span
                class="text-xl transition-transform group-hover:translate-x-1"
                aria-hidden="true"
            >
                →
            </span>
        </span>
    </a>
</main>

<style>
    .intro-panel {
        animation: intro-panel-enter 800ms cubic-bezier(0.2, 0.75, 0.3, 1) 120ms
            both;
    }

    @keyframes intro-panel-enter {
        from {
            opacity: 0;
            translate: 0 1.5rem;
            filter: blur(8px);
        }

        to {
            opacity: 1;
            translate: 0 0;
            filter: blur(0);
        }
    }

    .masonry-wall {
        position: absolute;
        inset: -30vh -1rem;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.75rem;
        transform: rotate(-4deg) scale(1.08);
        opacity: 0.72;
        filter: blur(4px);
    }

    .masonry-column {
        min-width: 0;
        overflow: hidden;
    }

    .masonry-column:nth-child(n + 4) {
        display: none;
    }

    .masonry-track,
    .masonry-set {
        display: flex;
        flex-direction: column;
    }

    .masonry-set {
        gap: 0.75rem;
    }

    .masonry-track {
        animation: drift-up 42s linear infinite;
        will-change: transform;
    }

    .masonry-column:nth-child(3n + 2) .masonry-track {
        animation-duration: 54s;
    }

    .masonry-column:nth-child(3n) .masonry-track {
        animation-duration: 48s;
        animation-delay: -18s;
    }

    .masonry-column.reverse .masonry-track {
        animation-name: drift-down;
    }

    .masonry-set {
        flex: none;
        padding-bottom: 0.75rem;
    }

    .masonry-card {
        overflow: hidden;
        border: 1px solid rgb(255 255 255 / 12%);
        border-radius: 1rem;
        background: #29243a;
        box-shadow: 0 12px 35px rgb(0 0 0 / 25%);
    }

    .masonry-card img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .masonry-card.portrait {
        aspect-ratio: 4 / 5;
    }

    .masonry-card.square {
        aspect-ratio: 1;
    }

    .masonry-card.tall {
        aspect-ratio: 3 / 5;
    }

    .masonry-card.landscape {
        aspect-ratio: 5 / 4;
    }

    @keyframes drift-up {
        from {
            transform: translateY(0);
        }
        to {
            transform: translateY(-50%);
        }
    }

    @keyframes drift-down {
        from {
            transform: translateY(-50%);
        }
        to {
            transform: translateY(0);
        }
    }

    @media (min-width: 640px) {
        .masonry-wall {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 1rem;
        }

        .masonry-column:nth-child(4) {
            display: block;
        }
    }

    @media (min-width: 1024px) {
        .masonry-wall {
            grid-template-columns: repeat(5, minmax(0, 1fr));
        }

        .masonry-column:nth-child(5) {
            display: block;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .masonry-track,
        .intro-panel {
            animation: none;
        }
    }
</style>

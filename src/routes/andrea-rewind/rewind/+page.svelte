<script>
    import { onMount } from 'svelte';

    let { data } = $props();
    let storyScroller;

    const openingMessage =
        'Estaba muy preocupado al inicio de este año cuando se me ocurrio hacerte un rewind de los soniditos que haces, pense que no lograriamos llenar los 12 meses, pero aqui estamos, espero te guste...';
    const closingMessage =
        'Andrea... Gracias por compartir todo este tiempo conmigo. Estuvimos tan cerca y la pasamos tan bien que hasta me diste muy buen material para poder prepararte esta tontería. Me alegra mucho haber podido terminar este proyecto y tener algo que me recuerde todos esos buenos momentos. Te amo.';

    const months = [
        {
            name: 'Enero',
            description:
                'TE 🦷 MUERDE 😭 EL 🍆 PREPUCIO 💀... Y 🎀 SE 😭 LO 🫦 PONE 💀 ENCIMA 😭✨'
        },
        {
            name: 'Febrero',
            description:
                'El Miguel y esperemos que no le siga el Samuel, esta 🖕 pa los cuñeños'
        },
        {
            name: 'Marzo',
            description:
                'Yo te elegí por ser ARMY 💜🥹🫶🏻, besote a la fan #1 de los BTS 💋'
        },
        {
            name: 'Abril',
            description: 'Ay, te bañas, por favor 😭😭'
        },
        {
            name: 'Mayo',
            description: '🐕🐕🐕🐕🐕 Scooby Doooby Doooo 🐕🐕🐕🐕🐕'
        },
        {
            name: 'Junio',
            description: 'Ajolocheinborns 🦎⚽'
        },
        {
            name: 'Julio',
            description: '🖐️🍑⛱️☀️'
        },
        {
            name: 'Agosto',
            description:
                'Estuvieron buenos los Backrooms, Gema del año la verdad...'
        },
        {
            name: 'Septiembre',
            description:
                'De saber que vendrías Te tendría un pastel, (que curioso que en nuestros cumpleaños hmmm 🤔)'
        },
        {
            name: 'Octubre',
            description: 'Thisss fuckin sheet 💩'
        },
        {
            name: 'Noviembre',
            description: '🐺'
        },
        {
            name: 'Diciembre',
            description: 'YOU 💅 GOT 😭 THEM 🤨 SISSY 💀 BOY 🎀 HANDS 🫦✨'
        }
    ];

    const timeline = $derived.by(() =>
        months.map((month, index) => ({
            ...month,
            number: String(index + 1).padStart(2, '0'),
            videos: data.videos.filter((video) => video.month === index + 1)
        }))
    );

    onMount(() => {
        const steps = storyScroller.querySelectorAll('.story-step');
        const videos = storyScroller.querySelectorAll('[data-scroll-video]');
        const pauseOtherVideos = (playingVideo) => {
            videos.forEach((video) => {
                if (video !== playingVideo) video.pause();
            });
        };
        const handleVideoPlay = (event) =>
            pauseOtherVideos(event.currentTarget);

        videos.forEach((video) =>
            video.addEventListener('play', handleVideoPlay)
        );

        if (!('IntersectionObserver' in window)) {
            steps.forEach((step) => step.classList.add('is-visible'));
            return () => {
                videos.forEach((video) =>
                    video.removeEventListener('play', handleVideoPlay)
                );
            };
        }

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.45 }
        );

        const videoObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const video = entry.target;
                    if (
                        entry.isIntersecting &&
                        entry.intersectionRatio >= 0.55
                    ) {
                        video.muted = false;
                        video.play().catch(() => {});
                    } else {
                        video.pause();
                    }
                });
            },
            { threshold: [0, 0.55] }
        );

        steps.forEach((step) => revealObserver.observe(step));
        videos.forEach((video) => videoObserver.observe(video));

        return () => {
            revealObserver.disconnect();
            videoObserver.disconnect();
            videos.forEach((video) =>
                video.removeEventListener('play', handleVideoPlay)
            );
        };
    });
</script>

<svelte:head>
    <title>Andrea (Soniditos) Rewind · 2026</title>
    <meta
        name="description"
        content="Los memes, videos y soniditos de Andrea a lo largo de 2026."
    />
</svelte:head>

<main
    class="h-screen snap-y snap-mandatory overflow-y-auto scroll-smooth bg-[#111111] text-white"
    bind:this={storyScroller}
>
    <a
        href="/andrea-rewind"
        class="fixed top-4 left-4 z-20 font-semibold text-orange-200 underline decoration-orange-400/50 decoration-2 underline-offset-4 transition hover:text-orange-100 hover:decoration-orange-200 sm:top-6 sm:left-6"
    >
        ← Volver
    </a>

    <section
        class="story-step flex min-h-[100svh] snap-start snap-always items-center justify-center px-6 py-24 text-center"
    >
        <div class="max-w-2xl">
            <h1 class="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
                Andrea <span class="text-orange-300">(Soniditos) Rewind</span>
            </h1>

            <p
                class="text-xl font-bold tracking-[0.3em] text-orange-300 uppercase"
            >
                2026
            </p>
            <p
                class="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg"
            >
                {openingMessage}
            </p>
            <p class="mt-12 text-sm text-white/35">Desliza para empezar ↓</p>
        </div>
    </section>

    {#each timeline as month}
        <section
            class="story-step flex min-h-[100svh] snap-start snap-always items-center justify-center px-6 py-24"
            aria-labelledby={`month-${month.number}`}
        >
            <div class="w-full max-w-5xl text-center">
                <p
                    class="font-mono text-lg tracking-[0.25em] text-orange-300/80"
                >
                    {month.number} / 12 - 2026
                </p>
                <h2
                    id={`month-${month.number}`}
                    class="mt-4 text-[clamp(4rem,16vw,11rem)] leading-none font-black tracking-tight"
                >
                    {month.name}
                </h2>
                <p
                    class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
                >
                    {month.description}
                </p>
            </div>
        </section>

        {#if month.videos.length}
            {#each month.videos as video, videoIndex}
                <section
                    class="video-step flex min-h-[100svh] snap-start snap-always items-center justify-center px-6 py-28 sm:py-36"
                    aria-label={`${video.title} · ${month.name} 2026`}
                >
                    <div class="w-full max-w-3xl">
                        {#if month.videos.length > 1}
                            <p
                                class="mb-4 font-mono text-xs tracking-widest text-white/40"
                            >
                                {String(videoIndex + 1).padStart(2, '0')} / {String(
                                    month.videos.length
                                ).padStart(2, '0')}
                            </p>
                        {/if}
                        <article>
                            <video
                                class="aspect-video max-h-[52svh] w-full rounded-xl bg-black object-contain sm:rounded-2xl"
                                src={video.src}
                                controls
                                playsinline
                                preload="none"
                                aria-label={video.title}
                                data-scroll-video
                            ></video>
                            <div class="mt-6 sm:mt-8">
                                <p
                                    class="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase"
                                >
                                    {month.name} 2026
                                </p>
                                <h3
                                    class="mt-2 text-xl font-bold uppercase sm:text-2xl"
                                >
                                    {video.title}
                                </h3>

                                <p
                                    class="mt-3 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base"
                                >
                                    {video.description}
                                </p>
                            </div>
                        </article>
                    </div>
                </section>
            {/each}
        {:else}
            <section
                class="video-step flex min-h-[100svh] snap-start snap-always items-center justify-center px-6 py-28 sm:py-36"
                aria-label={`Videos y memes de ${month.name}`}
            >
                <article
                    class="mx-auto flex w-full max-w-2xl items-center gap-5 border-t border-white/10 py-8 sm:gap-7 sm:py-10"
                >
                    <div
                        class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/5 text-2xl text-orange-300 sm:h-20 sm:w-20"
                    >
                        <span aria-hidden="true">♫</span>
                    </div>
                    <div>
                        <p
                            class="text-xs font-bold tracking-[0.2em] text-orange-300/80 uppercase"
                        >
                            Meme / sonidito · {month.name} 2026
                        </p>
                        <h3 class="mt-2 text-lg font-bold sm:text-xl">
                            {month.title}
                        </h3>
                        <p class="mt-2 text-sm leading-relaxed text-white/50">
                            {month.note}
                        </p>
                    </div>
                </article>
            </section>
        {/if}
    {/each}

    <section
        class="story-step flex min-h-[100svh] snap-start snap-always items-center justify-center border-t border-white/10 px-6 py-20 text-center"
    >
        <div class="max-w-xl">
            <p class="mt-6 text-xl leading-relaxed text-white/75 sm:text-2xl">
                {closingMessage}
            </p>

            <p class="mt-4 text-sm font-semibold text-white/70 italic">
                Atentamente, Alan.
            </p>
            <a
                href="/andrea-rewind"
                class="mt-10 inline-block font-semibold text-orange-200 underline decoration-orange-400/50 decoration-2 underline-offset-4 transition hover:text-orange-100 hover:decoration-orange-200"
            >
                Volver al inicio
            </a>
        </div>
    </section>
</main>

<style>
    .story-step {
        opacity: 0;
        translate: 0 1.25rem;
        filter: blur(4px);
        transition:
            opacity 650ms ease,
            translate 650ms cubic-bezier(0.2, 0.75, 0.3, 1),
            filter 650ms ease;
    }

    :global(.story-step.is-visible) {
        opacity: 1;
        translate: 0 0;
        filter: blur(0);
    }

    @media (prefers-reduced-motion: reduce) {
        .story-step {
            opacity: 1;
            translate: none;
            filter: none;
            transition: none;
        }
    }
</style>

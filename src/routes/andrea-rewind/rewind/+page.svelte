<script>
    const months = [
        {
            name: 'Enero',
            icon: '❄️',
            color: 'bg-orange-100',
            accent: 'text-orange-800',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Febrero',
            icon: '💌',
            color: 'bg-orange-50',
            accent: 'text-orange-700',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Marzo',
            icon: '🌱',
            color: 'bg-amber-100',
            accent: 'text-amber-800',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Abril',
            icon: '🎓',
            color: 'bg-orange-200',
            accent: 'text-orange-900',
            memes: [
                {
                    title: 'Meme o sonido de graduación',
                    date: 'Fecha de graduación (opcional)',
                    note: 'Añade aquí el sonido, meme o recuerdo de graduación.',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Mayo',
            icon: '🌼',
            color: 'bg-yellow-100',
            accent: 'text-orange-800',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Junio',
            icon: '☀️',
            color: 'bg-orange-100',
            accent: 'text-orange-700',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Julio',
            icon: '🍉',
            color: 'bg-amber-100',
            accent: 'text-orange-900',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Agosto',
            icon: '🌻',
            color: 'bg-amber-100',
            accent: 'text-orange-800',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Septiembre',
            icon: '🍂',
            color: 'bg-orange-100',
            accent: 'text-orange-800',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Octubre',
            icon: '🎃',
            color: 'bg-orange-200',
            accent: 'text-orange-900',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Noviembre',
            icon: '🍁',
            color: 'bg-amber-100',
            accent: 'text-orange-900',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        },
        {
            name: 'Diciembre',
            icon: '🎄',
            color: 'bg-orange-50',
            accent: 'text-orange-800',
            memes: [
                {
                    title: 'Añade aquí el primer meme o sonido',
                    date: 'Fecha (opcional)',
                    note: '¿Qué lo hizo gracioso o especial?',
                    soundUrl: ''
                }
            ]
        }
    ];

    let activeMonth = $state(null);
    let monthDialog;

    function openMonth(month) {
        activeMonth = month;
        monthDialog?.showModal();
    }

    function closeMonth() {
        monthDialog?.close();
    }
</script>

<svelte:head>
    <title>Andrea Rewind 2026</title>
    <meta
        name="description"
        content="Un recorrido por los memes y sonidos que Andrea creó durante 2026."
    />
</svelte:head>

<main class="min-h-screen bg-[#fffaf7] px-4 py-6 sm:px-6 sm:py-10">
    <div class="mx-auto max-w-6xl">
        <a
            href="/"
            class="mb-6 inline-block font-semibold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-900 hover:decoration-blue-700"
        >
            ← Volver a la página principal
        </a>

        <section
            aria-label="Meses de 2026"
            class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
        >
            {#each months as month, monthIndex}
                <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={activeMonth?.name === month.name}
                    onclick={() => openMonth(month)}
                    class="group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl border border-black/5 {month.color} p-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-44 sm:p-5"
                >
                    <span
                        class="absolute -right-2 -bottom-5 text-7xl opacity-20 transition duration-300 group-hover:scale-110 group-hover:rotate-12 sm:text-8xl"
                        aria-hidden="true"
                    >
                        {month.icon}
                    </span>
                    <span
                        class="relative flex w-full items-center justify-between"
                    >
                        <span
                            class="font-mono text-xs font-bold tracking-widest {month.accent}"
                        >
                            {String(monthIndex + 1).padStart(2, '0')} / 12
                        </span>
                    </span>
                    <span
                        class="relative mt-6 text-2xl font-black tracking-tight text-gray-900 sm:text-3xl"
                    >
                        {month.name}
                    </span>
                </button>
            {/each}
        </section>

        <dialog
            bind:this={monthDialog}
            aria-labelledby="month-dialog-title"
            onclick={(event) => {
                if (event.target === monthDialog) closeMonth();
            }}
            onclose={() => (activeMonth = null)}
            class="rewind-modal m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl bg-white p-0 text-gray-900 shadow-2xl"
        >
            {#if activeMonth}
                <div
                    class="relative overflow-hidden {activeMonth.color} px-6 py-7 sm:px-8"
                >
                    <span
                        class="absolute -right-2 -bottom-8 text-8xl opacity-20"
                        aria-hidden="true"
                    >
                        {activeMonth.icon}
                    </span>
                    <button
                        type="button"
                        onclick={closeMonth}
                        aria-label="Cerrar ventana"
                        class="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/75 text-xl text-gray-700 transition hover:rotate-90 hover:bg-white"
                    >
                        ×
                    </button>
                    <h2
                        id="month-dialog-title"
                        class="relative text-4xl font-black text-gray-900 sm:text-5xl"
                    >
                        {activeMonth.name}
                    </h2>
                </div>

                <div class="space-y-3 p-5 sm:p-8">
                    {#each activeMonth.memes as meme, memeIndex}
                        <article
                            class="rounded-2xl border border-gray-100 bg-[#fffdfb] p-4 sm:p-5"
                        >
                            <div
                                class="flex flex-wrap items-center justify-between gap-2"
                            >
                                <span
                                    class="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-800"
                                >
                                    Meme {String(memeIndex + 1).padStart(
                                        2,
                                        '0'
                                    )}
                                </span>
                                <span class="text-xs text-gray-400">
                                    {meme.date}
                                </span>
                            </div>
                            <h3 class="mt-3 text-lg font-bold text-gray-900">
                                {meme.title}
                            </h3>
                            <p
                                class="mt-2 text-sm leading-relaxed text-gray-600"
                            >
                                {meme.note}
                            </p>
                            {#if meme.soundUrl}
                                <audio
                                    class="mt-4 w-full"
                                    controls
                                    src={meme.soundUrl}
                                >
                                    Tu navegador no admite audio.
                                </audio>
                            {/if}
                        </article>
                    {/each}
                </div>
            {/if}
        </dialog>
    </div>
</main>

<style>
    .rewind-modal {
        opacity: 0;
        transform: translateY(0.75rem) scale(0.97);
        transition:
            opacity 220ms ease,
            transform 220ms ease,
            overlay 220ms allow-discrete,
            display 220ms allow-discrete;
    }

    .rewind-modal[open] {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

    .rewind-modal::backdrop {
        background-color: rgb(23 19 35 / 0);
        backdrop-filter: blur(0);
        transition:
            background-color 220ms ease,
            backdrop-filter 220ms ease,
            overlay 220ms allow-discrete;
    }

    .rewind-modal[open]::backdrop {
        background-color: rgb(23 19 35 / 70%);
        backdrop-filter: blur(4px);
    }

    @starting-style {
        .rewind-modal[open] {
            opacity: 0;
            transform: translateY(0.75rem) scale(0.97);
        }

        .rewind-modal[open]::backdrop {
            background-color: rgb(23 19 35 / 0);
            backdrop-filter: blur(0);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .rewind-modal,
        .rewind-modal::backdrop {
            transition-duration: 0.01ms;
        }
    }
</style>

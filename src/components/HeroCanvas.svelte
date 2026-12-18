<script lang="ts">
    import { onMount } from "svelte";
    import {
        mountStudio,
        normalizeStudioSettings,
    } from "asciify-engine/studio";
    import photo from "../assets/images/hero.webp";
    import { heroStudioInput } from "@data/hero-studio";

    // Zgodne z aspectRatio w hero-studio.ts
    const ASPECT = 21 / 9;

    let canvas: HTMLCanvasElement | undefined;

    onMount(() => {
        if (!canvas) return;

        const controller = new AbortController();
        let player: Awaited<ReturnType<typeof mountStudio>> | undefined;
        let disposed = false;
        let observer: ResizeObserver | undefined;

        const settings = normalizeStudioSettings(heroStudioInput);

        const resize = () => {
            if (!canvas || !player) return;
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            player.resize(
                Math.round(rect.width * dpr),
                Math.round((rect.width / ASPECT) * dpr),
                dpr,
            );
        };

        (async () => {
            try {
                player = await mountStudio(canvas!, photo.src, {
                    settings,
                    maxDimension: 1920,
                    maxCells: 20000,
                    adaptive: true,
                    signal: controller.signal,
                    onError: (error) => console.error(error),
                });

                if (disposed) {
                    player.destroy();
                    return;
                }

                resize();
                observer = new ResizeObserver(resize);
                observer.observe(canvas!);
            } catch (error) {
                if (
                    !(error instanceof DOMException && error.name === "AbortError")
                ) {
                    console.error(error);
                }
            }
        })();

        return () => {
            disposed = true;
            observer?.disconnect();
            controller.abort();
            player?.destroy();
        };
    });
</script>

<canvas
    bind:this={canvas}
    aria-hidden="true"
    class="block h-full w-full object-cover"
></canvas>

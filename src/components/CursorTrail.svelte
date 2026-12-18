<script lang="ts">
    import { onMount } from "svelte";

    onMount(() => {
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!canHover || reduced) return;

        let disposed = false;
        let destroyTrail: (() => void) | undefined;

        const start = async () => {
            const { cursorTrail } = await import("asciify-engine/kit");
            if (disposed) return;

            const cursor = cursorTrail({
                style: "wake",
                ink: "var(--color-accent)",
                charset: " .·",
                cellSize: 8,
                life: 500,
                zIndex: -1,
                skip: "[data-ascii-cursor-skip]",
            });
            destroyTrail = () => cursor.destroy();
        };

        window.addEventListener("pointermove", start, {
            passive: true,
            once: true,
        });

        return () => {
            disposed = true;
            window.removeEventListener("pointermove", start);
            destroyTrail?.();
        };
    });
</script>

<span hidden aria-hidden="true"></span>

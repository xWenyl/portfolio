<script lang="ts">
    import { onMount } from "svelte";
    import { background, fluid } from "asciify-engine/backgrounds";

    let host: HTMLDivElement | undefined;

    onMount(() => {
        if (!host) return;

        const field = background(host, {
            preset: fluid,
            finish: "ascii",
            palette: ["#100606", "#2A1A1A", "#5A3A42", "#B1838D"],
            charset: "asciify",
            cellSize: 10,
            speed: 0.5,
            opacity: 0.7,

            clear: document.getElementById("not-found-content") ?? false,
            lazy: true,
        });

        return () => field.destroy();
    });
</script>

<div
    bind:this={host}
    aria-hidden="true"
    class="fixed inset-0 z-0"
></div>

<script lang="ts">
  import { onMount } from 'svelte';
  import ButtonInput from '#lib/components/ButtonInput.svelte';
  import PriceDisplay from '#lib/components/PriceDisplay.svelte';
  import Input from '#lib/components/Input.svelte';
  import { percentFormatter } from '#lib/utils/index.js';

  let priceInput: HTMLInputElement | undefined = $state(undefined);

  let subtotal: number | undefined = $state(undefined);
  let tax: number | undefined = $state(undefined);
  let tip: number | undefined = $state(undefined);
  let subtotalCents = $derived(Math.round((subtotal ?? 0) * 100));
  let tipCents = $derived(Math.round((subtotalCents * (tip ?? 0)) / 100));
  let finalPrice = $derived(
    subtotal === undefined ? 0 : (subtotalCents + tipCents + Math.round((tax ?? 0) * 100)) / 100,
  );

  const allowedTips = [15, 20, 25, 30];

  function handleReset() {
    subtotal = undefined;
    tax = undefined;
    tip = undefined;

    priceInput?.focus();
  }

  onMount(() => {
    priceInput?.focus();
  });
</script>

<h1 class="mb-4 text-xl font-bold text-white">Tip Calculator</h1>

<Input
  name="price"
  label="Subtotal before tax"
  bind:value={subtotal}
  onclick={() => (subtotal = undefined)}
  bind:input={priceInput}
/>

<div class="mt-4 w-full">
  <label for="tax" class="mb-1 block text-sm text-white">Tax amount ($, optional)</label>
  <input
    id="tax"
    type="number"
    min="0"
    step="0.01"
    bind:value={tax}
    class="w-full rounded-sm bg-white px-2 py-2 shadow-sm"
  />
</div>

<ButtonInput
  items={allowedTips}
  label="tip"
  title="Tip %"
  placeholder="%"
  bind:value={tip}
  formatter={percentFormatter}
  inputChange={(value) => (tip = value)}
/>

<PriceDisplay finalPrice={tipCents / 100} title="Tip Amount" />

<PriceDisplay {finalPrice} />

<button
  onclick={handleReset}
  class="mt-4 mb-20 w-full shrink-0 rounded-sm border border-red-400 bg-white px-4 py-2 font-bold text-red-600 shadow-sm"
>
  Reset
</button>

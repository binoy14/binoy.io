<script lang="ts">
  let first: number | undefined = $state(undefined);
  let second: number | undefined = $state(undefined);
  let firstInput: HTMLInputElement;

  const numberFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
  const percentFormat = new Intl.NumberFormat('en-US', {
    style: 'percent',
    maximumFractionDigits: 2,
  });

  let difference = $derived(
    first !== undefined && second !== undefined && first >= 0 && second >= 0
      ? Math.abs(first - second)
      : undefined,
  );
  let average = $derived(first !== undefined && second !== undefined ? first / 2 + second / 2 : 0);
  let percentDifference = $derived(
    difference !== undefined && average > 0 ? difference / average : undefined,
  );

  function handleReset() {
    first = undefined;
    second = undefined;
    firstInput?.focus();
  }
</script>

<h1 class="mb-4 text-xl font-bold text-white">Percent Difference</h1>

<div class="grid w-full grid-cols-2 gap-3 text-white">
  <label for="first-value">
    First value
    <input
      id="first-value"
      type="number"
      min="0"
      step="any"
      bind:this={firstInput}
      bind:value={first}
      class="mt-1 w-full rounded-sm bg-white p-3 text-gray-900"
    />
  </label>
  <label for="second-value">
    Second value
    <input
      id="second-value"
      type="number"
      min="0"
      step="any"
      bind:value={second}
      class="mt-1 w-full rounded-sm bg-white p-3 text-gray-900"
    />
  </label>
</div>

<table aria-label="Comparison results" class="mt-4 w-full rounded-sm bg-white text-gray-900">
  <tbody>
    <tr class="border-b border-gray-200">
      <th scope="row" class="p-3 text-left font-medium">Absolute difference</th>
      <td class="p-3 text-right"
        >{difference === undefined ? '—' : numberFormat.format(difference)}</td
      >
    </tr>
    <tr>
      <th scope="row" class="p-3 text-left font-medium">Percent difference</th>
      <td class="p-3 text-right">
        {percentDifference === undefined ? '—' : percentFormat.format(percentDifference)}
      </td>
    </tr>
  </tbody>
</table>

<p class="mt-3 w-full text-sm text-white">
  Enter two non-negative values. Percent difference uses their average, so it’s undefined when both
  values are zero.
</p>

<button
  type="button"
  onclick={handleReset}
  class="mt-4 w-full rounded-sm border border-red-400 bg-white px-4 py-2 font-bold text-red-600 shadow-sm"
>
  Reset
</button>

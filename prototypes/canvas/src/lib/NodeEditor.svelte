<script>
  import { untrack } from 'svelte';
  import { STATEMENT_KINDS } from './model.svelte.js';
  import LocutorSelect from './LocutorSelect.svelte';

  let {
    node,
    dictionary,
    stanceKinds,
    locutors,
    stances = [],
    oncreatelocutor,
    oncommit,
    onclose,
  } = $props();

  // The editor works on a draft; closing it commits the draft back to the graph.
  let isStatement = $derived(node.type === 'statement');
  let text = $state(untrack(() => node.text ?? ''));
  let kind = $state(untrack(() => node.kind ?? 'proposition'));
  let relation = $state(untrack(() => node.relation ?? dictionary[0]));
  let locutor = $state(untrack(() => node.locutor ?? ''));
  let date = $state(untrack(() => node.date ?? ''));

  // Stances are edited here too, as drafts: closing the node editor applies them.
  let drafts = $state(untrack(() => stances.map((stance) => ({ ...stance }))));
  let nextDraft = 0;

  // A locutor can be created from any locutor select; `creating` remembers which
  // select asked for it: 'node', or the key of a stance draft.
  let creating = $state(null);
  let newName = $state('');
  let newKind = $state('user');

  function createLocutor() {
    const name = newName.trim();
    if (!name) return;
    const id = oncreatelocutor(name, newKind);
    if (creating === 'node') {
      locutor = id;
    } else {
      const draft = drafts.find((entry) => entry.key === creating);
      if (draft) draft.locutor = id;
    }
    creating = null;
    newName = '';
    newKind = 'user';
  }

  /** The model lets a node carry no locutor: its author is unknown or ignored. */
  function close() {
    if (isStatement) {
      oncommit({
        text: text.trim(),
        kind,
        date,
        locutor: locutor || null,
        stances: drafts.map(({ key, ...stance }) => stance),
      });
    } else {
      oncommit({ relation, date, locutor: locutor || null });
    }
    onclose();
  }

  function addDraft() {
    nextDraft += 1;
    drafts.push({
      key: `new-${nextDraft}`,
      id: null,
      kind: stanceKinds[0],
      locutor: locutors[0]?.id ?? '',
      date,
    });
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape') close();
  }}
/>

<div class="shade" role="presentation" onclick={close} onkeydown={() => {}}>
  <div
    class="sheet"
    role="dialog"
    aria-modal="true"
    aria-label={isStatement ? 'Modifier ce statement' : 'Modifier cette relation'}
    tabindex="-1"
    onclick={(event) => event.stopPropagation()}
    onkeydown={(event) => event.stopPropagation()}
  >
    {#if isStatement}
      <label class="field">
        <span class="caption">text</span>
        <textarea bind:value={text} rows="4"></textarea>
      </label>

      <label class="field">
        <span class="caption">kind</span>
        <select bind:value={kind}>
          {#each STATEMENT_KINDS as entry (entry)}
            <option value={entry}>{entry}</option>
          {/each}
        </select>
      </label>
    {:else}
      <label class="field">
        <span class="caption">type</span>
        <select bind:value={relation}>
          {#each dictionary as entry (entry)}
            <option value={entry}>{entry}</option>
          {/each}
        </select>
      </label>
    {/if}

    <label class="field">
      <span class="caption">locutor</span>
      <LocutorSelect
        {locutors}
        bind:value={locutor}
        onrequest={() => {
          creating = 'node';
        }}
      />
    </label>

    <label class="field">
      <span class="caption">date</span>
      <input bind:value={date} type="date" />
    </label>

    {#if isStatement}
      <fieldset class="stances">
        <legend class="caption">stances</legend>

        {#each drafts as draft (draft.key)}
          <div class="stance-row">
            <select bind:value={draft.kind} aria-label="stance kind">
              {#each stanceKinds as entry (entry)}
                <option value={entry}>{entry}</option>
              {/each}
            </select>

            <LocutorSelect
              {locutors}
              bind:value={draft.locutor}
              allowNone={false}
              onrequest={() => {
                creating = draft.key;
              }}
            />

            <input bind:value={draft.date} type="date" aria-label="stance date" />

            <button
              class="remove"
              title="Supprimer cette stance"
              aria-label="Supprimer cette stance"
              onclick={() => {
                drafts.splice(drafts.indexOf(draft), 1);
              }}
            >
              ×
            </button>
          </div>
        {/each}

        <button class="add" onclick={addDraft}>+ stance</button>
      </fieldset>
    {/if}

    {#if creating}
      <div class="create">
        <input
          bind:value={newName}
          placeholder="nom du locutor"
          aria-label="nom du locutor"
          onkeydown={(event) => {
            if (event.key === 'Enter') createLocutor();
          }}
        />
        <select bind:value={newKind} aria-label="kind du locutor">
          <option value="user">user</option>
          <option value="external">external</option>
        </select>
        <button class="add" onclick={createLocutor}>Créer</button>
        <button
          class="add"
          onclick={() => {
            creating = null;
          }}
        >
          annuler
        </button>
      </div>
    {/if}

    <div class="actions">
      <button class="close" onclick={close}>Fermer</button>
    </div>
  </div>
</div>

<style>
  .shade {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: grid;
    place-items: center;
    background: rgb(38 34 28 / 32%);
    padding: 24px;
  }

  .sheet {
    width: min(520px, 100%);
    max-height: calc(100vh - 48px);
    overflow-y: auto;
    padding: 22px 24px 18px;
    background: #fdfcf9;
    border-radius: 6px;
    box-shadow: 0 18px 40px rgb(30 26 20 / 24%);
    font-family: ui-sans-serif, system-ui, sans-serif;
    color: #26221c;
  }

  .field {
    display: block;
    margin: 0 0 16px;
  }

  .caption {
    display: block;
    margin: 0 0 6px;
    font-size: 10.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #8a8172;
  }

  textarea,
  select,
  input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border: 1px solid #cfc9bd;
    border-radius: 3px;
    background: #fff;
    color: inherit;
    font: inherit;
    font-size: 14px;
  }

  textarea {
    font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif;
    font-size: 15px;
    line-height: 1.45;
    resize: vertical;
  }

  .stances {
    margin: 0 0 16px;
    padding: 12px 0 0;
    border: 0;
    border-top: 1px solid #ece8de;
  }

  .stance-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1.2fr auto;
    gap: 6px;
    margin-bottom: 6px;
  }

  .stance-row select,
  .stance-row input {
    font-size: 12.5px;
    padding: 6px 8px;
  }

  .remove {
    padding: 0 8px;
    border: 1px solid #cfc9bd;
    border-radius: 3px;
    background: none;
    color: #7a3a2c;
    font: inherit;
    font-size: 14px;
    cursor: pointer;
  }

  .add {
    padding: 4px 0;
    border: 0;
    background: none;
    color: #8a8172;
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }

  .add:hover {
    color: #26221c;
  }

  .create {
    display: grid;
    grid-template-columns: 1fr auto auto auto;
    gap: 6px;
    align-items: center;
    margin: 0 0 16px;
    padding: 10px;
    border: 1px solid #e6e1d6;
    border-radius: 4px;
    background: #f7f4ec;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 6px;
  }

  .close {
    padding: 7px 16px;
    border: 1px solid #26221c;
    border-radius: 3px;
    background: #26221c;
    color: #fdfcf9;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
</style>

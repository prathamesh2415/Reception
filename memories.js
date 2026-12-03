/**
 * Engagement memory reel, shared across wedding and reception invites.
 *
 * To add real photos, set `image` to a file path (e.g. 'photos/engagement-1.jpg').
 * Leave `image` as '' to show a "Photo coming soon" frame instead.
 */
const MEMORIES = [
  { image: '', caption: '22 August — the ring went on and the whole hall cheered', by: 'The Big Moment' },
  { image: '', caption: 'Uncles owning the Sangeet floor before the DJ even warmed up', by: 'Family Squad' },
  { image: '', caption: 'Cousins, chaos, and twenty retakes for one group photo', by: 'Friends & Cousins' },
  { image: '', caption: 'Two smiles that said: okay, this is really happening', by: 'Sakshi & Prathamesh' },
  { image: '', caption: 'Aunties blessing the jodi (and approving the starters)', by: 'Both Families' },
  { image: '', caption: 'Lights, laughter, and the night nobody wanted to end', by: '22 Aug Flashback' },
];

const MEMORY_REEL_ID = 'memoryReel';
const MEMORY_EMPTY_TEXT = 'Memories are being gathered. Check back soon.';
const MEMORY_MISSING_TEXT = 'Engagement Photo';

function markMemoryMissing(frame) {
  frame.classList.add('is-missing');
  frame.dataset.placeholder = MEMORY_MISSING_TEXT;
}

function createMemoryPhoto(memory) {
  const frame = document.createElement('div');
  frame.className = 'memory-photo';

  if (!memory.image) {
    markMemoryMissing(frame);
    return frame;
  }

  const img = document.createElement('img');
  img.src = memory.image;
  img.alt = memory.caption;
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    img.remove();
    markMemoryMissing(frame);
  });
  frame.appendChild(img);
  return frame;
}

function createMemoryCard(memory) {
  const card = document.createElement('figure');
  card.className = 'memory-card';

  const caption = document.createElement('figcaption');
  caption.className = 'memory-caption';
  caption.textContent = memory.caption;

  const by = document.createElement('span');
  by.className = 'memory-by';
  by.textContent = memory.by;
  caption.appendChild(by);

  card.append(createMemoryPhoto(memory), caption);
  return card;
}

function createMemorySet(memories, isDuplicate) {
  const set = document.createElement('div');
  set.className = 'memory-set';
  if (isDuplicate) {
    set.setAttribute('aria-hidden', 'true');
  }
  memories.forEach((memory) => set.appendChild(createMemoryCard(memory)));
  return set;
}

function createEmptyMemoryMessage() {
  const message = document.createElement('p');
  message.className = 'memory-empty';
  message.textContent = MEMORY_EMPTY_TEXT;
  return message;
}

function renderMemoryReel(reel, memories) {
  reel.textContent = '';

  if (!memories.length) {
    reel.appendChild(createEmptyMemoryMessage());
    return;
  }

  const track = document.createElement('div');
  track.className = 'memory-track';
  track.append(createMemorySet(memories, false), createMemorySet(memories, true));
  reel.appendChild(track);
}

function initMemoryReel() {
  const reel = document.getElementById(MEMORY_REEL_ID);
  if (!reel) {
    return;
  }
  renderMemoryReel(reel, MEMORIES);
}

document.addEventListener('DOMContentLoaded', initMemoryReel);

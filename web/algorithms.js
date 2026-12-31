// ALGO STUDIO — Step-by-step frame generators for all 38 algorithms

window.ALGO_CATALOG = {
  sorting: [
    { id: "bubble", name: "Bubble Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
    { id: "selection", name: "Selection Sort", best: "O(n²)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
    { id: "insertion", name: "Insertion Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
    { id: "quick", name: "Quick Sort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)" },
    { id: "merge", name: "Merge Sort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
    { id: "heap", name: "Heap Sort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)" },
    { id: "shell", name: "Shell Sort", best: "O(n log n)", avg: "O(n^(4/3))", worst: "O(n^(3/2))", space: "O(1)" },
    { id: "cocktail", name: "Cocktail Shaker Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
    { id: "comb", name: "Comb Sort", best: "O(n log n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
    { id: "tim", name: "Tim Sort", best: "O(n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
    { id: "gnome", name: "Gnome Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
    { id: "radix", name: "Radix Sort", best: "O(nk)", avg: "O(nk)", worst: "O(nk)", space: "O(n + k)" },
    { id: "counting", name: "Counting Sort", best: "O(n + k)", avg: "O(n + k)", worst: "O(n + k)", space: "O(k)" }
  ],
  searching: [
    { id: "linear", name: "Linear Search", best: "O(1)", avg: "O(n)", worst: "O(n)", space: "O(1)" },
    { id: "binary", name: "Binary Search", best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
    { id: "jump", name: "Jump Search", best: "O(1)", avg: "O(√n)", worst: "O(√n)", space: "O(1)" },
    { id: "ternary", name: "Ternary Search", best: "O(1)", avg: "O(log₃ n)", worst: "O(log₃ n)", space: "O(1)" },
    { id: "exponential", name: "Exponential Search", best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" }
  ],
  graph: [
    { id: "bfs", name: "Breadth-First Search (BFS)", best: "O(V + E)", avg: "O(V + E)", worst: "O(V + E)", space: "O(V)" },
    { id: "dfs", name: "Depth-First Search (DFS)", best: "O(V + E)", avg: "O(V + E)", worst: "O(V + E)", space: "O(V)" },
    { id: "dijkstra", name: "Dijkstra's Algorithm", best: "O((V+E) log V)", avg: "O((V+E) log V)", worst: "O((V+E) log V)", space: "O(V)" },
    { id: "astar", name: "A* Search", best: "O(E)", avg: "O(b^d)", worst: "O(b^d)", space: "O(b^d)" },
    { id: "bellman", name: "Bellman-Ford Algorithm", best: "O(VE)", avg: "O(VE)", worst: "O(VE)", space: "O(V)" },
    { id: "floyd", name: "Floyd-Warshall Algorithm", best: "O(V³)", avg: "O(V³)", worst: "O(V³)", space: "O(V²)" },
    { id: "prims", name: "Prim's MST", best: "O(E log V)", avg: "O(E log V)", worst: "O(E log V)", space: "O(V)" },
    { id: "kruskal", name: "Kruskal's MST", best: "O(E log E)", avg: "O(E log E)", worst: "O(E log E)", space: "O(V)" }
  ],
  tree: [
    { id: "inorder", name: "BST Inorder Traversal", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(h)" },
    { id: "preorder", name: "BST Preorder Traversal", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(h)" },
    { id: "postorder", name: "BST Postorder Traversal", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(h)" }
  ],
  dp: [
    { id: "fibonacci", name: "Fibonacci Sequence", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(n)" },
    { id: "knapsack", name: "0/1 Knapsack", best: "O(nW)", avg: "O(nW)", worst: "O(nW)", space: "O(nW)" },
    { id: "lcs", name: "Longest Common Subsequence", best: "O(mn)", avg: "O(mn)", worst: "O(mn)", space: "O(mn)" },
    { id: "coin", name: "Coin Change", best: "O(nA)", avg: "O(nA)", worst: "O(nA)", space: "O(A)" }
  ],
  sliding: [
    { id: "maxsum", name: "Maximum Sum Subarray (K)", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(1)" },
    { id: "kdistinct", name: "Longest Substring (K Distinct)", best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(k)" }
  ],
  string: [
    { id: "kmp", name: "KMP Pattern Search", best: "O(n + m)", avg: "O(n + m)", worst: "O(n + m)", space: "O(m)" },
    { id: "rabinkarp", name: "Rabin-Karp Rolling Hash", best: "O(n + m)", avg: "O(n + m)", worst: "O(nm)", space: "O(1)" },
    { id: "boyermoore", name: "Boyer-Moore Search", best: "O(n / m)", avg: "O(n)", worst: "O(nm)", space: "O(σ)" }
  ]
};

// ---------------- SORTING ----------------
function generateSortingFrames(algoId, initialArr) {
  const arr = [...initialArr];
  const frames = [];
  const n = arr.length;
  const snap = (highlights = [], sorted = [], status = "") => {
    frames.push({ type: "bars", arr: [...arr], highlights, sorted: [...sorted], status });
  };
  const allSorted = () => Array.from({ length: n }, (_, i) => i);

  snap([], [], "Initial array ready.");

  if (algoId === "bubble") {
    const done = new Set();
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        snap([j, j + 1], done, `Comparing ${arr[j]} and ${arr[j + 1]}`);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
          snap([j, j + 1], done, `Swapped ${arr[j + 1]} and ${arr[j]}`);
        }
      }
      done.add(n - 1 - i);
      if (!swapped) break;
    }
    snap([], allSorted(), "Bubble Sort complete!");
  } else if (algoId === "selection") {
    const done = new Set();
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        snap([minIdx, j], done, `Scanning for minimum: current min=${arr[minIdx]}`);
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        snap([i, minIdx], done, `Placed ${arr[i]} at index ${i}`);
      }
      done.add(i);
    }
    snap([], allSorted(), "Selection Sort complete!");
  } else if (algoId === "insertion") {
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      snap([i], Array.from({ length: i }, (_, k) => k), `Inserting ${key}`);
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        snap([j, j + 1], [], `Shifting ${arr[j]} right`);
        j--;
      }
      arr[j + 1] = key;
      snap([j + 1], [], `Inserted ${key} at index ${j + 1}`);
    }
    snap([], allSorted(), "Insertion Sort complete!");
  } else if (algoId === "quick") {
    const done = new Set();
    function qs(lo, hi) {
      if (lo > hi) return;
      if (lo === hi) { done.add(lo); return; }
      const pivot = arr[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        snap([j, hi], done, `Pivot=${pivot}: comparing ${arr[j]}`);
        if (arr[j] < pivot) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          snap([i, j], done, `Swapped ${arr[i]} and ${arr[j]}`);
          i++;
        }
      }
      [arr[i], arr[hi]] = [arr[hi], arr[i]];
      done.add(i);
      snap([i], done, `Pivot ${pivot} placed at index ${i}`);
      qs(lo, i - 1);
      qs(i + 1, hi);
    }
    qs(0, n - 1);
    snap([], allSorted(), "Quick Sort complete!");
  } else if (algoId === "merge") {
    function ms(l, r) {
      if (l >= r) return;
      const m = (l + r) >> 1;
      ms(l, m);
      ms(m + 1, r);
      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);
      let i = 0, j = 0, k = l;
      while (i < left.length && j < right.length) {
        snap([k], [], `Merging [${l}..${r}]: comparing ${left[i]} and ${right[j]}`);
        arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        snap([k - 1], [], `Wrote ${arr[k - 1]} at index ${k - 1}`);
      }
      while (i < left.length) { arr[k++] = left[i++]; snap([k - 1], [], `Merging remaining ${arr[k - 1]}`); }
      while (j < right.length) { arr[k++] = right[j++]; snap([k - 1], [], `Merging remaining ${arr[k - 1]}`); }
    }
    ms(0, n - 1);
    snap([], allSorted(), "Merge Sort complete!");
  } else if (algoId === "heap") {
    const done = new Set();
    function heapify(size, root) {
      let largest = root;
      const l = 2 * root + 1, r = 2 * root + 2;
      if (l < size && arr[l] > arr[largest]) largest = l;
      if (r < size && arr[r] > arr[largest]) largest = r;
      if (largest !== root) {
        [arr[root], arr[largest]] = [arr[largest], arr[root]];
        snap([root, largest], done, `Heapify swap ${arr[root]} ↔ ${arr[largest]}`);
        heapify(size, largest);
      }
    }
    for (let i = (n >> 1) - 1; i >= 0; i--) heapify(n, i);
    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      done.add(i);
      snap([0, i], done, `Extracted max ${arr[i]} to index ${i}`);
      heapify(i, 0);
    }
    snap([], allSorted(), "Heap Sort complete!");
  } else if (algoId === "shell") {
    for (let gap = n >> 1; gap > 0; gap >>= 1) {
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;
        while (j >= gap && arr[j - gap] > temp) {
          snap([j, j - gap], [], `Gap ${gap}: shifting ${arr[j - gap]}`);
          arr[j] = arr[j - gap];
          j -= gap;
        }
        arr[j] = temp;
        snap([j], [], `Gap ${gap}: placed ${temp} at ${j}`);
      }
    }
    snap([], allSorted(), "Shell Sort complete!");
  } else if (algoId === "cocktail") {
    let start = 0, end = n - 1, swapped = true;
    const done = new Set();
    while (swapped) {
      swapped = false;
      for (let i = start; i < end; i++) {
        snap([i, i + 1], done, `Forward pass: ${arr[i]} vs ${arr[i + 1]}`);
        if (arr[i] > arr[i + 1]) { [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]; swapped = true; }
      }
      done.add(end--);
      if (!swapped) break;
      swapped = false;
      for (let i = end - 1; i >= start; i--) {
        snap([i, i + 1], done, `Backward pass: ${arr[i]} vs ${arr[i + 1]}`);
        if (arr[i] > arr[i + 1]) { [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]; swapped = true; }
      }
      done.add(start++);
    }
    snap([], allSorted(), "Cocktail Shaker Sort complete!");
  } else if (algoId === "comb") {
    let gap = n, sortedFlag = false;
    while (!sortedFlag) {
      gap = Math.floor(gap / 1.3);
      if (gap <= 1) { gap = 1; sortedFlag = true; }
      for (let i = 0; i + gap < n; i++) {
        snap([i, i + gap], [], `Comb gap=${gap}: comparing ${arr[i]} and ${arr[i + gap]}`);
        if (arr[i] > arr[i + gap]) {
          [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
          sortedFlag = false;
        }
      }
    }
    snap([], allSorted(), "Comb Sort complete!");
  } else if (algoId === "tim") {
    const RUN = 8;
    for (let start = 0; start < n; start += RUN) {
      const end = Math.min(start + RUN - 1, n - 1);
      for (let i = start + 1; i <= end; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= start && arr[j] > key) {
          arr[j + 1] = arr[j];
          snap([j, j + 1], [], `Insertion run [${start}..${end}]`);
          j--;
        }
        arr[j + 1] = key;
      }
    }
    for (let size = RUN; size < n; size *= 2) {
      for (let left = 0; left < n; left += 2 * size) {
        const mid = Math.min(left + size - 1, n - 1);
        const right = Math.min(left + 2 * size - 1, n - 1);
        if (mid < right) {
          const L = arr.slice(left, mid + 1), R = arr.slice(mid + 1, right + 1);
          let i = 0, j = 0, k = left;
          while (i < L.length && j < R.length) {
            arr[k++] = L[i] <= R[j] ? L[i++] : R[j++];
            snap([k - 1], [], `TimSort merging run size ${size}`);
          }
          while (i < L.length) { arr[k++] = L[i++]; snap([k - 1], [], `TimSort merge`); }
          while (j < R.length) { arr[k++] = R[j++]; snap([k - 1], [], `TimSort merge`); }
        }
      }
    }
    snap([], allSorted(), "Tim Sort complete!");
  } else if (algoId === "gnome") {
    let idx = 0;
    while (idx < n) {
      if (idx === 0 || arr[idx] >= arr[idx - 1]) {
        snap([idx], [], `Advancing at index ${idx}`);
        idx++;
      } else {
        [arr[idx], arr[idx - 1]] = [arr[idx - 1], arr[idx]];
        snap([idx, idx - 1], [], `Swapping backward at ${idx}`);
        idx--;
      }
    }
    snap([], allSorted(), "Gnome Sort complete!");
  } else if (algoId === "radix") {
    const maxVal = Math.max(...arr);
    for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
      const output = new Array(n).fill(0);
      const count = new Array(10).fill(0);
      for (let i = 0; i < n; i++) count[Math.floor(arr[i] / exp) % 10]++;
      for (let i = 1; i < 10; i++) count[i] += count[i - 1];
      for (let i = n - 1; i >= 0; i--) {
        const d = Math.floor(arr[i] / exp) % 10;
        output[count[d] - 1] = arr[i];
        count[d]--;
      }
      for (let i = 0; i < n; i++) {
        arr[i] = output[i];
        snap([i], [], `Radix pass exp=${exp}: placing ${arr[i]}`);
      }
    }
    snap([], allSorted(), "Radix Sort complete!");
  } else if (algoId === "counting") {
    const maxVal = Math.max(...arr);
    const count = new Array(maxVal + 1).fill(0);
    for (let i = 0; i < n; i++) {
      count[arr[i]]++;
      snap([i], [], `Counting frequency of ${arr[i]}`);
    }
    let idx = 0;
    for (let v = 0; v <= maxVal; v++) {
      while (count[v] > 0) {
        arr[idx] = v;
        snap([idx], Array.from({ length: idx }, (_, k) => k), `Writing ${v} at index ${idx}`);
        idx++;
        count[v]--;
      }
    }
    snap([], allSorted(), "Counting Sort complete!");
  }

  return frames;
}

// ---------------- SEARCHING ----------------
function generateSearchingFrames(algoId, initialArr, target) {
  const arr = algoId === "linear" ? [...initialArr] : [...initialArr].sort((a, b) => a - b);
  const frames = [];
  const n = arr.length;
  const snap = (highlights = [], found = [], range = null, status = "") => {
    frames.push({ type: "bars", arr: [...arr], highlights, sorted: found, range, status });
  };

  snap([], [], null, `Searching for target ${target}...`);

  if (algoId === "linear") {
    for (let i = 0; i < n; i++) {
      snap([i], [], null, `Checking index ${i} (value=${arr[i]})`);
      if (arr[i] === target) {
        snap([], [i], null, `Found ${target} at index ${i}!`);
        return frames;
      }
    }
    snap([], [], null, `${target} not found in array.`);
  } else if (algoId === "binary") {
    let lo = 0, hi = n - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      snap([mid], [], [lo, hi], `Range [${lo}..${hi}], mid=${mid} (${arr[mid]})`);
      if (arr[mid] === target) {
        snap([], [mid], null, `Found ${target} at index ${mid}!`);
        return frames;
      }
      if (arr[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    snap([], [], null, `${target} not found.`);
  } else if (algoId === "jump") {
    const step = Math.floor(Math.sqrt(n));
    let prev = 0, curr = step;
    while (prev < n && arr[Math.min(curr, n) - 1] < target) {
      snap([Math.min(curr, n) - 1], [], [prev, Math.min(curr, n) - 1], `Jumping block [${prev}..${Math.min(curr, n) - 1}]`);
      prev = curr;
      curr += step;
      if (prev >= n) { snap([], [], null, `${target} not found.`); return frames; }
    }
    for (let i = prev; i < Math.min(curr, n); i++) {
      snap([i], [], [prev, Math.min(curr, n) - 1], `Linear scan at index ${i} (${arr[i]})`);
      if (arr[i] === target) { snap([], [i], null, `Found ${target} at index ${i}!`); return frames; }
    }
    snap([], [], null, `${target} not found.`);
  } else if (algoId === "ternary") {
    let lo = 0, hi = n - 1;
    while (lo <= hi) {
      const third = Math.floor((hi - lo) / 3);
      const m1 = lo + third, m2 = hi - third;
      snap([m1, m2], [], [lo, hi], `Probing m1=${m1} (${arr[m1]}), m2=${m2} (${arr[m2]})`);
      if (arr[m1] === target) { snap([], [m1], null, `Found ${target} at index ${m1}!`); return frames; }
      if (arr[m2] === target) { snap([], [m2], null, `Found ${target} at index ${m2}!`); return frames; }
      if (target < arr[m1]) hi = m1 - 1;
      else if (target > arr[m2]) lo = m2 + 1;
      else { lo = m1 + 1; hi = m2 - 1; }
    }
    snap([], [], null, `${target} not found.`);
  } else if (algoId === "exponential") {
    if (arr[0] === target) { snap([], [0], null, `Found ${target} at index 0!`); return frames; }
    let i = 1;
    while (i < n && arr[i] <= target) {
      snap([i], [], [0, i], `Exponential bound check at index ${i} (${arr[i]})`);
      i *= 2;
    }
    let lo = i >> 1, hi = Math.min(i, n - 1);
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      snap([mid], [], [lo, hi], `Binary search [${lo}..${hi}], mid=${mid} (${arr[mid]})`);
      if (arr[mid] === target) { snap([], [mid], null, `Found ${target} at index ${mid}!`); return frames; }
      if (arr[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    snap([], [], null, `${target} not found.`);
  }

  return frames;
}

// ---------------- GRAPH ----------------
const SAMPLE_GRAPH = {
  nodes: [
    { id: 0, label: "A", x: 0.14, y: 0.5 },
    { id: 1, label: "B", x: 0.34, y: 0.2 },
    { id: 2, label: "C", x: 0.34, y: 0.8 },
    { id: 3, label: "D", x: 0.62, y: 0.2 },
    { id: 4, label: "E", x: 0.62, y: 0.8 },
    { id: 5, label: "F", x: 0.86, y: 0.5 }
  ],
  edges: [
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 2, w: 2 },
    { u: 1, v: 2, w: 1 },
    { u: 1, v: 3, w: 5 },
    { u: 2, v: 4, w: 8 },
    { u: 2, v: 3, w: 3 },
    { u: 3, v: 4, w: 2 },
    { u: 3, v: 5, w: 6 },
    { u: 4, v: 5, w: 3 }
  ]
};

function generateGraphFrames(algoId) {
  const { nodes, edges } = SAMPLE_GRAPH;
  const n = nodes.length;
  const adj = Array.from({ length: n }, () => []);
  edges.forEach((e, idx) => {
    adj[e.u].push({ to: e.v, w: e.w, idx });
    adj[e.v].push({ to: e.u, w: e.w, idx });
  });

  const frames = [];
  const snap = (activeNodes = [], visitedNodes = [], activeEdges = [], mstEdges = [], labels = null, status = "") => {
    frames.push({
      type: "graph",
      nodes,
      edges,
      activeNodes: [...activeNodes],
      visitedNodes: [...visitedNodes],
      activeEdges: [...activeEdges],
      mstEdges: [...mstEdges],
      labels,
      status
    });
  };

  snap([], [], [], [], null, "Graph initialized (Start: A, Target: F).");

  if (algoId === "bfs") {
    const visited = new Set([0]);
    const queue = [0];
    const usedEdges = [];
    while (queue.length) {
      const u = queue.shift();
      snap([u], visited, [], usedEdges, null, `Visiting node ${nodes[u].label}`);
      for (const { to, idx } of adj[u]) {
        if (!visited.has(to)) {
          visited.add(to);
          usedEdges.push(idx);
          queue.push(to);
          snap([u, to], visited, [idx], usedEdges, null, `Discovered ${nodes[to].label} from ${nodes[u].label}`);
        }
      }
    }
    snap([], visited, [], usedEdges, null, "BFS traversal complete!");
  } else if (algoId === "dfs") {
    const visited = new Set();
    const usedEdges = [];
    function dfs(u) {
      visited.add(u);
      snap([u], visited, [], usedEdges, null, `Exploring ${nodes[u].label}`);
      for (const { to, idx } of adj[u]) {
        if (!visited.has(to)) {
          usedEdges.push(idx);
          snap([u, to], visited, [idx], usedEdges, null, `Traversing ${nodes[u].label} → ${nodes[to].label}`);
          dfs(to);
        }
      }
    }
    dfs(0);
    snap([], visited, [], usedEdges, null, "DFS traversal complete!");
  } else if (algoId === "dijkstra" || algoId === "astar") {
    const dist = Array(n).fill(Infinity);
    const parentEdge = Array(n).fill(-1);
    const visited = new Set();
    dist[0] = 0;
    const h = (u) => algoId === "astar" ? Math.round(Math.hypot(nodes[u].x - nodes[5].x, nodes[u].y - nodes[5].y) * 10) : 0;

    for (let step = 0; step < n; step++) {
      let u = -1, best = Infinity;
      for (let i = 0; i < n; i++) {
        if (!visited.has(i) && dist[i] + h(i) < best) { best = dist[i] + h(i); u = i; }
      }
      if (u === -1 || dist[u] === Infinity) break;
      visited.add(u);
      const treeEdges = parentEdge.filter(e => e !== -1);
      snap([u], visited, [], treeEdges, dist.map(d => d === Infinity ? "∞" : d), `Settled ${nodes[u].label} (dist=${dist[u]})`);
      if (algoId === "astar" && u === 5) break;
      for (const { to, w, idx } of adj[u]) {
        if (!visited.has(to) && dist[u] + w < dist[to]) {
          dist[to] = dist[u] + w;
          parentEdge[to] = idx;
          snap([u, to], visited, [idx], treeEdges, dist.map(d => d === Infinity ? "∞" : d), `Relaxed ${nodes[to].label} → dist=${dist[to]}`);
        }
      }
    }
    snap([], visited, [], parentEdge.filter(e => e !== -1), dist.map(d => d === Infinity ? "∞" : d), `${algoId === "astar" ? "A*" : "Dijkstra"} complete!`);
  } else if (algoId === "bellman") {
    const dist = Array(n).fill(Infinity);
    const parentEdge = Array(n).fill(-1);
    dist[0] = 0;
    for (let iter = 1; iter < n; iter++) {
      let changed = false;
      edges.forEach((e, idx) => {
        for (const [u, v] of [[e.u, e.v], [e.v, e.u]]) {
          if (dist[u] !== Infinity && dist[u] + e.w < dist[v]) {
            dist[v] = dist[u] + e.w;
            parentEdge[v] = idx;
            changed = true;
            snap([u, v], [], [idx], parentEdge.filter(x => x !== -1), dist.map(d => d === Infinity ? "∞" : d), `Pass ${iter}: updated ${nodes[v].label}=${dist[v]}`);
          }
        }
      });
      if (!changed) break;
    }
    snap([], [0, 1, 2, 3, 4, 5], [], parentEdge.filter(x => x !== -1), dist.map(d => d === Infinity ? "∞" : d), "Bellman-Ford shortest paths complete!");
  } else if (algoId === "floyd") {
    const dist = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => (i === j ? 0 : Infinity)));
    edges.forEach(e => { dist[e.u][e.v] = e.w; dist[e.v][e.u] = e.w; });
    for (let k = 0; k < n; k++) {
      snap([k], [], [], [], dist[0].map(d => d === Infinity ? "∞" : d), `Using ${nodes[k].label} as intermediate vertex`);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (dist[i][k] + dist[k][j] < dist[i][j]) {
            dist[i][j] = dist[i][k] + dist[k][j];
          }
        }
      }
    }
    snap([], [0, 1, 2, 3, 4, 5], [], [], dist[0].map(d => d === Infinity ? "∞" : d), "Floyd-Warshall all-pairs distances computed (showing dist from A)!");
  } else if (algoId === "prims") {
    const inMst = new Set([0]);
    const mst = [];
    while (inMst.size < n) {
      let bestEdge = -1, bestW = Infinity, nextNode = -1;
      edges.forEach((e, idx) => {
        const uIn = inMst.has(e.u), vIn = inMst.has(e.v);
        if (uIn !== vIn && e.w < bestW) {
          bestW = e.w; bestEdge = idx; nextNode = uIn ? e.v : e.u;
        }
      });
      if (bestEdge === -1) break;
      inMst.add(nextNode);
      mst.push(bestEdge);
      snap([nextNode], inMst, [bestEdge], mst, null, `Prim's added edge weight ${bestW} → ${nodes[nextNode].label}`);
    }
    snap([], inMst, [], mst, null, "Prim's MST complete!");
  } else if (algoId === "kruskal") {
    const parent = Array.from({ length: n }, (_, i) => i);
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const sorted = edges.map((e, idx) => ({ ...e, idx })).sort((a, b) => a.w - b.w);
    const mst = [];
    const visited = new Set();
    for (const e of sorted) {
      snap([e.u, e.v], visited, [e.idx], mst, null, `Checking edge ${nodes[e.u].label}-${nodes[e.v].label} (w=${e.w})`);
      const ru = find(e.u), rv = find(e.v);
      if (ru !== rv) {
        parent[ru] = rv;
        mst.push(e.idx);
        visited.add(e.u); visited.add(e.v);
        snap([e.u, e.v], visited, [], mst, null, `Added edge ${nodes[e.u].label}-${nodes[e.v].label} to MST`);
      }
    }
    snap([], visited, [], mst, null, "Kruskal's MST complete!");
  }

  return frames;
}

// ---------------- TREE ----------------
function generateTreeFrames(algoId) {
  const nodes = [
    { id: 0, val: 50, x: 0.5, y: 0.16, left: 1, right: 2 },
    { id: 1, val: 30, x: 0.28, y: 0.42, left: 3, right: 4 },
    { id: 2, val: 70, x: 0.72, y: 0.42, left: 5, right: 6 },
    { id: 3, val: 20, x: 0.16, y: 0.72, left: null, right: null },
    { id: 4, val: 40, x: 0.39, y: 0.72, left: null, right: null },
    { id: 5, val: 60, x: 0.61, y: 0.72, left: null, right: null },
    { id: 6, val: 80, x: 0.84, y: 0.72, left: null, right: null }
  ];
  const frames = [];
  const order = [];
  const snap = (active = null, visited = [], status = "") => {
    frames.push({ type: "tree", nodes, active, visited: [...visited], order: [...order], status });
  };
  snap(null, [], "Binary Search Tree ready.");

  function traverse(id) {
    if (id === null) return;
    const node = nodes[id];
    if (algoId === "preorder") {
      order.push(node.val);
      snap(id, order, `Preorder visit: ${node.val} | Order: [${order.join(", ")}]`);
    }
    traverse(node.left);
    if (algoId === "inorder") {
      order.push(node.val);
      snap(id, order, `Inorder visit: ${node.val} | Order: [${order.join(", ")}]`);
    }
    traverse(node.right);
    if (algoId === "postorder") {
      order.push(node.val);
      snap(id, order, `Postorder visit: ${node.val} | Order: [${order.join(", ")}]`);
    }
  }
  traverse(0);
  snap(null, order, `Traversal complete: [${order.join(", ")}]`);
  return frames;
}

// ---------------- DP ----------------
function generateDpFrames(algoId) {
  const frames = [];
  if (algoId === "fibonacci") {
    const n = 10;
    const dp = Array(n + 1).fill(0);
    dp[1] = 1;
    frames.push({ type: "dp", headers: Array.from({ length: n + 1 }, (_, i) => `F(${i})`), rows: [ [...dp] ], active: [0, 1], status: "Base cases: F(0)=0, F(1)=1" });
    for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      frames.push({ type: "dp", headers: Array.from({ length: n + 1 }, (_, k) => `F(${k})`), rows: [ [...dp] ], active: [0, i], status: `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${dp[i]}` });
    }
  } else if (algoId === "knapsack") {
    const weights = [2, 3, 4, 5], values = [3, 4, 5, 6], W = 7;
    const dp = Array.from({ length: weights.length + 1 }, () => Array(W + 1).fill(0));
    const headers = ["Item\\Cap", ...Array.from({ length: W + 1 }, (_, w) => `w=${w}`)];
    const mkRows = () => dp.map((r, idx) => [idx === 0 ? "∅" : `#${idx}(${weights[idx-1]}kg,$${values[idx-1]})`, ...r]);
    frames.push({ type: "dp", headers, rows: mkRows(), active: [0, 1], status: "0/1 Knapsack DP table initialized." });
    for (let i = 1; i <= weights.length; i++) {
      for (let w = 1; w <= W; w++) {
        dp[i][w] = dp[i - 1][w];
        if (weights[i - 1] <= w) dp[i][w] = Math.max(dp[i][w], values[i - 1] + dp[i - 1][w - weights[i - 1]]);
        frames.push({ type: "dp", headers, rows: mkRows(), active: [i, w + 1], status: `dp[${i}][${w}] = ${dp[i][w]}` });
      }
    }
  } else if (algoId === "lcs") {
    const s1 = "AGGTAB", s2 = "GXTXAYB";
    const dp = Array.from({ length: s1.length + 1 }, () => Array(s2.length + 1).fill(0));
    const headers = ["", "∅", ...s2.split("")];
    const mkRows = () => dp.map((r, i) => [i === 0 ? "∅" : s1[i - 1], ...r]);
    frames.push({ type: "dp", headers, rows: mkRows(), active: [0, 1], status: `LCS("${s1}", "${s2}") initialized.` });
    for (let i = 1; i <= s1.length; i++) {
      for (let j = 1; j <= s2.length; j++) {
        dp[i][j] = s1[i - 1] === s2[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
        frames.push({ type: "dp", headers, rows: mkRows(), active: [i, j + 1], status: `Compare ${s1[i - 1]} & ${s2[j - 1]} → ${dp[i][j]}` });
      }
    }
  } else if (algoId === "coin") {
    const coins = [1, 3, 4], amount = 8;
    const dp = Array(amount + 1).fill("∞");
    dp[0] = 0;
    const headers = Array.from({ length: amount + 1 }, (_, i) => `Amt ${i}`);
    frames.push({ type: "dp", headers, rows: [ [...dp] ], active: [0, 0], status: `Coins: [${coins.join(", ")}], Target: ${amount}` });
    for (let a = 1; a <= amount; a++) {
      let best = Infinity;
      for (const c of coins) {
        if (a - c >= 0 && dp[a - c] !== "∞") best = Math.min(best, dp[a - c] + 1);
      }
      dp[a] = best === Infinity ? "∞" : best;
      frames.push({ type: "dp", headers, rows: [ [...dp] ], active: [0, a], status: `Min coins for amount ${a}: ${dp[a]}` });
    }
  }
  return frames;
}

// ---------------- SLIDING WINDOW ----------------
function generateSlidingFrames(algoId) {
  const frames = [];
  if (algoId === "maxsum") {
    const arr = [2, 1, 5, 1, 3, 2, 8, 1, 4], k = 3;
    let winSum = 0, maxSum = 0;
    for (let i = 0; i < arr.length; i++) {
      winSum += arr[i];
      if (i >= k - 1) {
        maxSum = Math.max(maxSum, winSum);
        frames.push({
          type: "sequence",
          items: arr,
          window: [i - k + 1, i],
          active: [i],
          matches: [],
          status: `Window [${i - k + 1}..${i}] sum = ${winSum}, maxSum = ${maxSum}`
        });
        winSum -= arr[i - k + 1];
      } else {
        frames.push({ type: "sequence", items: arr, window: [0, i], active: [i], matches: [], status: `Building initial window: sum = ${winSum}` });
      }
    }
  } else {
    const str = "araaci", k = 2;
    const freq = {};
    let l = 0, best = 0;
    for (let r = 0; r < str.length; r++) {
      freq[str[r]] = (freq[str[r]] || 0) + 1;
      while (Object.keys(freq).length > k) {
        freq[str[l]]--;
        if (freq[str[l]] === 0) delete freq[str[l]];
        l++;
      }
      best = Math.max(best, r - l + 1);
      frames.push({
        type: "sequence",
        items: str.split(""),
        window: [l, r],
        active: [r],
        matches: [],
        status: `Window "${str.slice(l, r + 1)}" (${Object.keys(freq).length} distinct), best len = ${best}`
      });
    }
  }
  return frames;
}

// ---------------- STRING SEARCH ----------------
function generateStringFrames(algoId, text = "ABABDABACDABABCABAB", pattern = "ABABCABAB") {
  const frames = [];
  const n = text.length, m = pattern.length;
  const chars = text.split("");
  const snap = (active = [], window = null, matches = [], status = "") => {
    frames.push({ type: "sequence", items: chars, active, window, matches: [...matches], pattern, status });
  };
  if (!m || m > n) { snap([], null, [], "Pattern must be non-empty and <= text length."); return frames; }

  const matches = [];
  if (algoId === "kmp") {
    const lps = Array(m).fill(0);
    for (let i = 1, len = 0; i < m;) {
      if (pattern[i] === pattern[len]) lps[i++] = ++len;
      else if (len) len = lps[len - 1];
      else lps[i++] = 0;
    }
    let i = 0, j = 0;
    while (i < n) {
      snap([i], [i - j, i - j + m - 1], matches, `KMP comparing text[${i}]='${text[i]}' & pat[${j}]='${pattern[j]}'`);
      if (pattern[j] === text[i]) { i++; j++; }
      if (j === m) {
        for (let k = i - j; k < i; k++) matches.push(k);
        snap([], [i - j, i - 1], matches, `Match found at index ${i - j}!`);
        j = lps[j - 1];
      } else if (i < n && pattern[j] !== text[i]) {
        if (j !== 0) j = lps[j - 1];
        else i++;
      }
    }
  } else if (algoId === "rabinkarp") {
    const d = 256, q = 101;
    let p = 0, t = 0, h = 1;
    for (let i = 0; i < m - 1; i++) h = (h * d) % q;
    for (let i = 0; i < m; i++) {
      p = (d * p + pattern.charCodeAt(i)) % q;
      t = (d * t + text.charCodeAt(i)) % q;
    }
    for (let i = 0; i <= n - m; i++) {
      snap([i], [i, i + m - 1], matches, `Window [${i}..${i + m - 1}] hash=${t} (target=${p})`);
      if (p === t && text.slice(i, i + m) === pattern) {
        for (let k = i; k < i + m; k++) matches.push(k);
        snap([], [i, i + m - 1], matches, `Match found at index ${i}!`);
      }
      if (i < n - m) {
        t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
        if (t < 0) t += q;
      }
    }
  } else if (algoId === "boyermoore") {
    const bad = {};
    for (let i = 0; i < m; i++) bad[pattern[i]] = i;
    let s = 0;
    while (s <= n - m) {
      let j = m - 1;
      while (j >= 0 && pattern[j] === text[s + j]) {
        snap([s + j], [s, s + m - 1], matches, `Boyer-Moore match at text[${s + j}]='${text[s + j]}'`);
        j--;
      }
      if (j < 0) {
        for (let k = s; k < s + m; k++) matches.push(k);
        snap([], [s, s + m - 1], matches, `Match found at index ${s}!`);
        s += s + m < n ? m - (bad[text[s + m]] ?? -1) : 1;
      } else {
        snap([s + j], [s, s + m - 1], matches, `Mismatch at text[${s + j}]='${text[s + j]}' → shifting`);
        s += Math.max(1, j - (bad[text[s + j]] ?? -1));
      }
    }
  }
  if (frames.length === 0) snap([], null, [], "No match found.");
  return frames;
}

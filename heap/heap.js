class Heap {
    constructor(comparator = (a, b) => a - b) {
        this.heap = [];
        this.comparator = comparator;
    }

    empty() {
        return this.heap.length === 0;
    }

    get size() {
        return this.heap.length;
    }

    value(idx) {
        return this.heap[idx];
    }

    peek() {
        return this.heap[0];
    }

    offer(val) {
        this.heap.push(val);
        this.siftUp(this.size - 1, val);
    }

    siftUp(idx, k) {
        while (idx > 0) {
            const parent = Math.floor((idx - 1) / 2);

            if (this.comparator(k, this.value(parent)) >= 0) {
                break;
            }

            this.heap[idx] = this.heap[parent];
            idx = parent;
        }

        this.heap[idx] = k;
    }

    poll() {
        if (this.empty()) {
            return null;
        }

        const val = this.heap[0];
        const last = this.heap.pop();

        if (!this.empty()) {
            this.siftDown(0, last);
        }

        return val;
    }

    siftDown(idx, k) {
        while (idx < Math.floor(this.size / 2)) {
            const child = idx * 2 + 1;

            const candidate =
                child + 1 < this.size &&
                this.comparator(
                    this.value(child),
                    this.value(child + 1)
                ) > 0
                    ? child + 1
                    : child;

            if (this.comparator(k, this.value(candidate)) <= 0) {
                break;
            }

            this.heap[idx] = this.value(candidate);
            idx = candidate;
        }

        this.heap[idx] = k;
    }
}

function main() {
    const minHeap = new Heap((a, b) => a - b);
    [5, 3, 8, 1, 4, 2].forEach(x => minHeap.offer(x));
    while (!minHeap.empty()) {
        console.log(minHeap.poll());
    }
    // 1 2 3 4 5 8

    const maxHeap = new Heap((a, b) => b - a);
    [5, 3, 8, 1, 4, 2].forEach(x => maxHeap.offer(x));
    while (!maxHeap.empty()) {
        console.log(maxHeap.poll());
    }
    // 8 5 4 3 2 1
}

main();
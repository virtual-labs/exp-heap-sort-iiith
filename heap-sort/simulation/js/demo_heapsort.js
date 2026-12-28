// Copyright 2011 David Galles, University of San Francisco. All rights reserved.
//
// Redistribution and use in source and binary forms, with or without modification, are
// permitted provided that the following conditions are met:
//
// 1. Redistributions of source code must retain the above copyright notice, this list of
// conditions and the following disclaimer.
//
// 2. Redistributions in binary form must reproduce the above copyright notice, this list
// of conditions and the following disclaimer in the documentation and/or other materials
// provided with the distribution.
//
// THIS SOFTWARE IS PROVIDED BY <COPYRIGHT HOLDER> ``AS IS'' AND ANY EXPRESS OR IMPLIED
// WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
// FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL <COPYRIGHT HOLDER> OR
// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
// CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
// ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
// SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
// NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF
// ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
//
// The views and conclusions contained in the software and documentation are those of the
// authors and should not be interpreted as representing official policies, either expressed
// or implied, of the University of San Francisco

var observationCounter = 0;
var lastComment = null;

function displayComment(text) {
  // Skip empty, whitespace-only, or number-only text
  if (!text || text.trim() === "" || /^\d+$/.test(text.trim())) {
    return;
  }
  // The animation library reports each label update twice in the same step
  // (ObjectManager.setText and AnimatedLabel.setText), so log it only once.
  if (text === lastComment) {
    return;
  }
  lastComment = text;
  Promise.resolve().then(function () {
    lastComment = null;
  });
  observationCounter++;
  var logDiv = document.getElementById("observation-log");
  var entry = document.createElement("div");
  entry.style.marginBottom = "8px";
  entry.style.padding = "5px";
  entry.style.borderLeft = "3px solid #288ec8";
  entry.style.backgroundColor = "white";
  entry.innerHTML = `<strong>#${observationCounter}:</strong> ${text}`;
  logDiv.appendChild(entry);
  logDiv.scrollTop = logDiv.scrollHeight; // Auto-scroll to latest
}

function clearObservationLog() {
  observationCounter = 0;
  document.getElementById("observation-log").innerHTML = "";
}

var ARRAY_SIZE = 16;
var ARRAY_ELEM_WIDTH = 50;
var ARRAY_ELEM_HEIGHT = 50;
var ARRAY_INITIAL_X = 30;

var ARRAY_Y_POS = 50;
var ARRAY_LABEL_Y_POS = 17;

// Row below the tree that receives the extracted minimums in ascending order
var OUTPUT_Y_POS = 430;
var OUTPUT_TITLE_Y_POS = 392;

var isAnimating = false;

class HeapSort extends Algorithm {
  constructor(am) {
    super();
    this.init(am);
  }

  init(am) {
    super.init(am);
    this.addControls();
    this.nextIndex = 0;
    this.HeapXPositions = [
      0, 450, 250, 650, 150, 350, 550, 750, 100, 200, 300, 400, 500, 600, 700,
      800, 75, 125, 175, 225, 275, 325, 375, 425, 475, 525, 575, 625, 675, 725,
      775, 825,
    ];
    this.HeapYPositions = [
      0, 100, 170, 170, 240, 240, 240, 240, 310, 310, 310, 310, 310, 310, 310,
      310, 380, 380, 380, 380, 380, 380, 380, 380, 380, 380, 380, 380, 380, 380,
      380, 380,
    ];
    this.commands = [];
    this.createArray();
  }

  addControls() {
    this.randomizeArrayButton = document.getElementById("heap-sort-random-btn");
    this.randomizeArrayButton.onclick = this.randomizeCallback.bind(this);
    this.heapsortButton = document.getElementById("heap-sort-sort-btn");
    this.heapsortButton.onclick = this.heapsortCallback.bind(this);
  }

  createArray() {
    this.arrayData = new Array(ARRAY_SIZE);
    this.arrayLabels = new Array(ARRAY_SIZE);
    this.arrayRects = new Array(ARRAY_SIZE);
    this.circleObjs = new Array(ARRAY_SIZE);
    this.ArrayXPositions = new Array(ARRAY_SIZE);
    this.oldData = new Array(ARRAY_SIZE);
    this.currentHeapSize = 0;

    for (var i = 1; i < ARRAY_SIZE; i++) {
      this.arrayData[i] = Math.floor(1 + Math.random() * 999);
      this.oldData[i] = this.arrayData[i];

      this.ArrayXPositions[i] = ARRAY_INITIAL_X + i * ARRAY_ELEM_WIDTH;
      this.arrayLabels[i] = this.nextIndex++;
      this.arrayRects[i] = this.nextIndex++;
      this.circleObjs[i] = this.nextIndex++;
      this.cmd(
        "CreateRectangle",
        this.arrayRects[i],
        this.arrayData[i],
        ARRAY_ELEM_WIDTH,
        ARRAY_ELEM_HEIGHT,
        this.ArrayXPositions[i],
        ARRAY_Y_POS
      );
      this.cmd(
        "CreateLabel",
        this.arrayLabels[i],
        i - 1,
        this.ArrayXPositions[i],
        ARRAY_LABEL_Y_POS
      );
      this.cmd("SetForegroundColor", this.arrayLabels[i], "#0000FF");
    }
    this.swapLabel1 = this.nextIndex++;
    this.swapLabel2 = this.nextIndex++;
    this.swapLabel3 = this.nextIndex++;
    this.swapLabel4 = this.nextIndex++;
    this.descriptLabel1 = this.nextIndex++;
    this.descriptLabel2 = this.nextIndex++;
    this.cmd("CreateLabel", this.descriptLabel1, "", 20, 40, 0);
    this.createOutputRow();
    //this.cmd("CreateLabel", this.descriptLabel2, "", this.nextIndex, 40, 120, 0);
    this.animationManager.StartNewAnimation(this.commands);
    this.animationManager.skipForward();
    this.animationManager.clearHistory();
  }

  // Creates the empty "Sorted output" row shown below the tree.
  createOutputRow() {
    this.outputRects = new Array(ARRAY_SIZE);
    this.outputTitle = this.nextIndex++;
    this.cmd(
      "CreateLabel",
      this.outputTitle,
      "Sorted output (ascending):",
      (this.ArrayXPositions[1] + this.ArrayXPositions[ARRAY_SIZE - 1]) / 2,
      OUTPUT_TITLE_Y_POS
    );
    for (var i = 1; i < ARRAY_SIZE; i++) {
      this.outputRects[i] = this.nextIndex++;
      this.cmd(
        "CreateRectangle",
        this.outputRects[i],
        "",
        ARRAY_ELEM_WIDTH,
        ARRAY_ELEM_HEIGHT,
        this.ArrayXPositions[i],
        OUTPUT_Y_POS
      );
    }
  }

  // Empties the output row and shows the whole heap array again.
  clearOutputRow() {
    for (var i = 1; i < ARRAY_SIZE; i++) {
      this.cmd("SetText", this.outputRects[i], "");
      this.cmd("SetAlpha", this.arrayRects[i], 1);
    }
  }

  heapsortCallback(event) {
    // Always sort the generated array, so the demo can be repeated.
    for (var k = 1; k < ARRAY_SIZE; k++) {
      this.arrayData[k] = this.oldData[k];
    }
    displayComment(
      "Heap Sort with a min-heap: build the min-heap, then repeatedly move the minimum (root) to the next position of the Sorted output row."
    );
    this.commands = this.buildHeap("");

    this.cmd("Step");

    this.cmd("Step");
    var outIndex = 1;
    for (var i = ARRAY_SIZE - 1; i >= 1; i--) {
      var minValue = this.arrayData[1];
      this.cmd(
        "SetText",
        this.descriptLabel1,
        `Extracting minimum element (${minValue}) from heap of size ${i} into the sorted output.`
      );
      this.cmd("Step");
      // Move the root (current minimum) to the next free output position.
      this.cmd(
        "CreateLabel",
        this.swapLabel1,
        minValue,
        this.HeapXPositions[1],
        this.HeapYPositions[1]
      );
      this.cmd("SetText", this.circleObjs[1], "");
      this.cmd("SetText", this.arrayRects[1], "");
      this.cmd(
        "Move",
        this.swapLabel1,
        this.ArrayXPositions[outIndex],
        OUTPUT_Y_POS
      );
      this.cmd("Step");
      this.cmd("SetText", this.outputRects[outIndex], minValue);
      this.cmd("Delete", this.swapLabel1);
      outIndex++;

      if (i > 1) {
        // Move the last heap element to the root, then push it down.
        var lastValue = this.arrayData[i];
        this.cmd(
          "SetText",
          this.descriptLabel1,
          `Moving the last element (${lastValue}) to the root.`
        );
        this.cmd(
          "CreateLabel",
          this.swapLabel2,
          lastValue,
          this.HeapXPositions[i],
          this.HeapYPositions[i]
        );
        this.cmd("SetText", this.circleObjs[i], "");
        this.cmd("SetText", this.arrayRects[i], "");
        this.cmd(
          "Move",
          this.swapLabel2,
          this.HeapXPositions[1],
          this.HeapYPositions[1]
        );
        this.cmd("Step");
        this.arrayData[1] = lastValue;
        this.arrayData[i] = "";
        this.cmd("SetText", this.circleObjs[1], lastValue);
        this.cmd("SetText", this.arrayRects[1], lastValue);
        this.cmd("Delete", this.swapLabel2);
        this.cmd("Delete", this.circleObjs[i]);
        this.cmd("SetAlpha", this.arrayRects[i], 0.2);
        this.currentHeapSize = i - 1;
        this.cmd(
          "SetText",
          this.descriptLabel1,
          `Restoring min-heap property by pushing down the new root (${lastValue}) in reduced heap of size ${i - 1}.`
        );
        this.cmd("Step");
        this.pushDown(1);
      } else {
        this.arrayData[1] = "";
        this.cmd("Delete", this.circleObjs[1]);
        this.cmd("SetAlpha", this.arrayRects[1], 0.2);
        this.currentHeapSize = 0;
      }
    }
    this.cmd(
      "SetText",
      this.descriptLabel1,
      "Heap Sort complete. The sorted output row is in ascending order."
    );
    this.cmd("Step");
    this.animationManager.StartNewAnimation(this.commands);
  }

  randomizeCallback(ignored) {
    this.randomizeArray();
  }

  swap(index1, index2) {
    this.cmd("Step");
    this.cmd("SetText", this.arrayRects[index1], "");
    this.cmd("SetText", this.arrayRects[index2], "");
    this.cmd("SetText", this.circleObjs[index1], "");
    this.cmd("SetText", this.circleObjs[index2], "");
    this.cmd(
      "CreateLabel",
      this.swapLabel1,
      this.arrayData[index1],
      this.ArrayXPositions[index1],
      ARRAY_Y_POS
    );
    this.cmd(
      "CreateLabel",
      this.swapLabel2,
      this.arrayData[index2],
      this.ArrayXPositions[index2],
      ARRAY_Y_POS
    );
    this.cmd(
      "CreateLabel",
      this.swapLabel3,
      this.arrayData[index1],
      this.HeapXPositions[index1],
      this.HeapYPositions[index1]
    );
    this.cmd(
      "CreateLabel",
      this.swapLabel4,
      this.arrayData[index2],
      this.HeapXPositions[index2],
      this.HeapYPositions[index2]
    );
    this.cmd(
      "Move",
      this.swapLabel1,
      this.ArrayXPositions[index2],
      ARRAY_Y_POS
    );
    this.cmd(
      "Move",
      this.swapLabel2,
      this.ArrayXPositions[index1],
      ARRAY_Y_POS
    );
    this.cmd(
      "Move",
      this.swapLabel3,
      this.HeapXPositions[index2],
      this.HeapYPositions[index2]
    );
    this.cmd(
      "Move",
      this.swapLabel4,
      this.HeapXPositions[index1],
      this.HeapYPositions[index1]
    );
    var tmp = this.arrayData[index1];
    this.arrayData[index1] = this.arrayData[index2];
    this.arrayData[index2] = tmp;
    this.cmd("Step");
    this.cmd("SetText", this.arrayRects[index1], this.arrayData[index1]);
    this.cmd("SetText", this.arrayRects[index2], this.arrayData[index2]);
    this.cmd("SetText", this.circleObjs[index1], this.arrayData[index1]);
    this.cmd("SetText", this.circleObjs[index2], this.arrayData[index2]);
    this.cmd("Delete", this.swapLabel1);
    this.cmd("Delete", this.swapLabel2);
    this.cmd("Delete", this.swapLabel3);
    this.cmd("Delete", this.swapLabel4);
  }

  setIndexHighlight(index, highlightVal) {
    /* console.log(
      `*** setIndexHighlight called: index=${index}, value=${
        this.arrayData[index]
      }, highlight=${highlightVal ? "ON" : "OFF"}`
    );
    console.log(
      `   Circle ID: ${this.circleObjs[index]}, Rect ID: ${this.arrayRects[index]}`
    );*/
    this.cmd("SetHighlight", this.circleObjs[index], highlightVal);
    this.cmd("SetHighlight", this.arrayRects[index], highlightVal);
    /*console.log(`   SetHighlight commands queued for circle and rectangle`);*/
  }

  randomizeArray() {
    this.commands = new Array();
    for (var i = 1; i < ARRAY_SIZE; i++) {
      this.arrayData[i] = Math.floor(1 + Math.random() * 999);
      this.cmd("SetText", this.arrayRects[i], this.arrayData[i]);
      this.oldData[i] = this.arrayData[i];
    }
    this.clearOutputRow();
    clearObservationLog();
    displayComment(
      "New random array generated. Click 'Heap Sort' to begin animation."
    );
    this.animationManager.StartNewAnimation(this.commands);
    this.animationManager.skipForward();
    this.animationManager.clearHistory();
  }

  reset() {
    for (var i = 1; i < ARRAY_SIZE; i++) {
      this.arrayData[i] = this.oldData[i];
      this.cmd("SetText", this.arrayRects[i], this.arrayData[i]);
    }
    this.commands = new Array();
  }

  pushDown(index) {
    var smallestIndex;
    this.cmd(
      "SetText",
      this.descriptLabel1,
      `Processing node at index ${index - 1} (value: ${
        this.arrayData[index]
      }) to ensure min heap property.`
    );
    this.cmd("Step");
    while (true) {
      if (index * 2 > this.currentHeapSize) {
        this.cmd("Step");
        return;
      }
      smallestIndex = 2 * index;
      if (index * 2 + 1 <= this.currentHeapSize) {
        this.setIndexHighlight(2 * index, 1);
        this.setIndexHighlight(2 * index + 1, 1);
        this.cmd("Step");
        this.setIndexHighlight(2 * index, 0);
        this.setIndexHighlight(2 * index + 1, 0);
        if (this.arrayData[2 * index + 1] < this.arrayData[2 * index]) {
          smallestIndex = 2 * index + 1;
          this.cmd(
            "SetText",
            this.descriptLabel1,
            `Right child (${
              this.arrayData[2 * index + 1]
            }) is smaller. Selecting for comparison with parent.`
          );
        } else {
          this.cmd(
            "SetText",
            this.descriptLabel1,
            `Left child (${
              this.arrayData[2 * index]
            }) is smaller. Selecting for comparison with parent.`
          );
        }
        this.cmd("Step");
      }
      this.cmd(
        "SetText",
        this.descriptLabel1,
        `Comparing parent (${this.arrayData[index]}) with selected child (${this.arrayData[smallestIndex]}).`
      );
      this.setIndexHighlight(index, 1);
      this.setIndexHighlight(smallestIndex, 1);
      this.cmd("Step");
      this.setIndexHighlight(index, 0);
      this.setIndexHighlight(smallestIndex, 0);
      if (this.arrayData[smallestIndex] < this.arrayData[index]) {
        this.cmd(
          "SetText",
          this.descriptLabel1,
          `Child (${this.arrayData[smallestIndex]}) < Parent (${this.arrayData[index]}). Swapping to restore min-heap property.`
        );
        this.cmd("Step");
        this.swap(smallestIndex, index);
        index = smallestIndex;
      } else {
        this.cmd(
          "SetText",
          this.descriptLabel1,
          `Parent (${this.arrayData[index]}) ≤ Child (${this.arrayData[smallestIndex]}). Min-heap property satisfied.`
        );
        this.cmd("Step");
        return;
      }
    }
  }

  buildHeap(ignored) {
    this.commands = new Array();
    this.clearOutputRow();

    this.cmd("Step");
    for (var i = 1; i < ARRAY_SIZE; i++) {
      this.cmd(
        "CreateCircle",
        this.circleObjs[i],
        this.arrayData[i],
        this.HeapXPositions[i],
        this.HeapYPositions[i]
      );
      this.cmd("SetText", this.arrayRects[i], this.arrayData[i]);
      if (i > 1) {
        this.cmd(
          "Connect",
          this.circleObjs[Math.floor(i / 2)],
          this.circleObjs[i]
        );
      }
    }
    displayComment(
      "Binary tree structure created. Starting heapification from bottom-up..."
    );
    this.cmd("Step");
    this.currentHeapSize = ARRAY_SIZE - 1;
    var nextElem = this.currentHeapSize;
    while (nextElem > 0) {
      this.pushDown(nextElem);
      nextElem = nextElem - 1;
    }
    return this.commands;
  }

  disableUI(event) {
    this.heapsortButton.disabled = true;
    this.randomizeArrayButton.disabled = true;
  }

  enableUI(event) {
    this.heapsortButton.disabled = false;
    this.randomizeArrayButton.disabled = false;
  }
}

var currentAlg;

function init() {
  var animManag = initCanvas();
  currentAlg = new HeapSort(animManag, canvas.width, canvas.height);
}

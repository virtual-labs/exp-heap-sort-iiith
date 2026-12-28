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
// SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
// ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
// NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF
// ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
//
// The views and conclusions contained in the software and documentation are those of the
// authors and should not be interpreted as representing official policies, either expressed
// or implied, of the University of San Francisco

function displayComment(text) {
  // The animation library also sends cell values and an empty status text here
  // (when an animation ends); ignore them so the exercise messages stay visible.
  if (!text || String(text).trim() === "" || /^\d+$/.test(String(text).trim())) {
    return;
  }
  $("#nextcomment").html(text);
}

const ARRAY_SIZE = 16;
const ARRAY_ELEM_WIDTH = 50;
const ARRAY_ELEM_HEIGHT = 50;
const ARRAY_INITIAL_X = 30;

const ARRAY_Y_POS = 50;
const ARRAY_LABEL_Y_POS = 17;

class Heap extends Algorithm {
  constructor(am) {
    super();
    this.holdingIndex = 0;
    this.questionState = 0;
    this.correctAnswer = true;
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
    document.getElementById("nextcomment").innerHTML =
      "Let's start with a new question.";
  }

  addControls() {
    this.insertButton = document.getElementById("heap-prac-next-btn");
    this.insertButton.onclick = this.insertCallback.bind(this);
    this.swapButton = document.getElementById("heap-prac-swap-btn");
    this.swapButton.onclick = this.swapCallback.bind(this);
    this.doneButton = document.getElementById("heap-prac-done-btn");
    this.doneButton.onclick = this.doneCallback.bind(this);
    this.resetButton = document.getElementById("heap-prac-reset-btn");
    this.resetButton.onclick = this.clearCallback.bind(this);
  }

  createArray() {
    this.arrayData = new Array(ARRAY_SIZE);
    this.arrayLabels = new Array(ARRAY_SIZE);
    this.arrayRects = new Array(ARRAY_SIZE);
    this.circleObjs = new Array(ARRAY_SIZE);
    this.ArrayXPositions = new Array(ARRAY_SIZE);
    this.currentHeapSize = 0;

    for (var i = 0; i < ARRAY_SIZE; i++) {
      this.ArrayXPositions[i] = ARRAY_INITIAL_X + i * ARRAY_ELEM_WIDTH;
      this.arrayLabels[i] = this.nextIndex++;
      this.arrayRects[i] = this.nextIndex++;
      this.circleObjs[i] = this.nextIndex++;
      this.cmd(
        "CreateRectangle",
        this.arrayRects[i],
        "",
        ARRAY_ELEM_WIDTH,
        ARRAY_ELEM_HEIGHT,
        this.ArrayXPositions[i],
        ARRAY_Y_POS,
      );
      this.cmd(
        "CreateLabel",
        this.arrayLabels[i],
        i,
        this.ArrayXPositions[i],
        ARRAY_LABEL_Y_POS,
      );
      this.cmd("SetForegroundColor", this.arrayLabels[i], "#0000FF");
    }
    this.cmd("SetText", this.arrayRects[0], "-INF");
    this.swapLabel1 = this.nextIndex++;
    this.swapLabel2 = this.nextIndex++;
    this.swapLabel3 = this.nextIndex++;
    this.swapLabel4 = this.nextIndex++;
    this.descriptLabel1 = this.nextIndex++;
    this.descriptLabel2 = this.nextIndex++;
    this.cmd("CreateLabel", this.descriptLabel1, "", 20, 10, 0);
    this.animationManager.StartNewAnimation(this.commands);
    this.animationManager.skipForward();
    this.animationManager.clearHistory();
  }

  insertCallback(event) {
    if (this.currentHeapSize >= ARRAY_SIZE - 1) {
      displayComment(
        "The heap is full. The current task is over. Please click Reset to start over.",
      );
      this.disableAllExceptReset();
      return;
    }
    var insertedValue = this.normalizeNumber(Math.ceil(Math.random() * 100), 4);
    this.implementAction(this.insertElement.bind(this), insertedValue);
    this.questionState = 1;
    this.enableUI();
    this.holdingIndex = this.currentHeapSize;
  }

  swapCallback() {
    if (
      this.holdingIndex <= 1 ||
      Number(this.arrayData[this.holdingIndex]) >=
        Number(this.arrayData[Math.floor(this.holdingIndex / 2)])
    ) {
      this.correctAnswer = false;
      return;
    }
    this.implementAction(this.swapElements.bind(this), "");
  }

  doneCallback() {
    this.questionState = 0;
    if (
      this.holdingIndex > 1 &&
      Number(this.arrayData[this.holdingIndex]) <
        Number(this.arrayData[Math.floor(this.holdingIndex / 2)])
    ) {
      this.correctAnswer = false;
    }

    var heapFull = this.currentHeapSize >= ARRAY_SIZE - 1;
    var message;
    if (this.correctAnswer === true) {
      message = heapFull
        ? "Congratulations! Well done, all your answers are correct. The heap is full: click Reset to start a new exercise."
        : "Well done, all your answers till now are correct. Click Next Insertion to continue.";
    } else {
      message =
        "Sorry, you got something wrong. Please click Reset and try again, or go back and practice.";
    }
    // Shown as the last animation step: text written directly to the comment box
    // is overwritten while the animation runs.
    this.implementAction(this.done.bind(this), message);
    this.enableUI();
  }

  clearCallback() {
    this.commands = new Array();
    this.correctAnswer = true;
    this.implementAction(this.clear.bind(this), "");
    this.questionState = 0;
    document.getElementById("nextcomment").innerHTML =
      "Heap cleared. You can insert a new value.";
    this.enableAllButtons();
  }

  reset() {
    this.currentHeapSize = 0;
  }

  swap(index1, index2) {
    this.cmd("SetText", this.arrayRects[index1], "");
    this.cmd("SetText", this.arrayRects[index2], "");
    this.cmd("SetText", this.circleObjs[index1], "");
    this.cmd("SetText", this.circleObjs[index2], "");
    this.cmd(
      "CreateLabel",
      this.swapLabel1,
      this.arrayData[index1],
      this.ArrayXPositions[index1],
      ARRAY_Y_POS,
    );
    this.cmd(
      "CreateLabel",
      this.swapLabel2,
      this.arrayData[index2],
      this.ArrayXPositions[index2],
      ARRAY_Y_POS,
    );
    this.cmd(
      "CreateLabel",
      this.swapLabel3,
      this.arrayData[index1],
      this.HeapXPositions[index1],
      this.HeapYPositions[index1],
    );
    this.cmd(
      "CreateLabel",
      this.swapLabel4,
      this.arrayData[index2],
      this.HeapXPositions[index2],
      this.HeapYPositions[index2],
    );
    this.cmd(
      "Move",
      this.swapLabel1,
      this.ArrayXPositions[index2],
      ARRAY_Y_POS,
    );
    this.cmd(
      "Move",
      this.swapLabel2,
      this.ArrayXPositions[index1],
      ARRAY_Y_POS,
    );
    this.cmd(
      "Move",
      this.swapLabel3,
      this.HeapXPositions[index2],
      this.HeapYPositions[index2],
    );
    this.cmd(
      "Move",
      this.swapLabel4,
      this.HeapXPositions[index1],
      this.HeapYPositions[index1],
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
    this.cmd("SetHighlight", this.circleObjs[index], highlightVal);
    this.cmd("SetHighlight", this.arrayRects[index], highlightVal);
  }

  insertElement(insertedValue) {
    this.commands = new Array();

    if (this.currentHeapSize >= ARRAY_SIZE - 1) {
      this.cmd("SetText", this.descriptLabel1, "Heap Full!");
      return this.commands;
    }

    this.cmd(
      "SetText",
      this.descriptLabel1,
      "Inserting Element: " + insertedValue,
    );
    this.cmd("Step");
    this.currentHeapSize++;
    this.arrayData[this.currentHeapSize] = insertedValue;
    this.cmd(
      "CreateCircle",
      this.circleObjs[this.currentHeapSize],
      "",
      this.HeapXPositions[this.currentHeapSize],
      this.HeapYPositions[this.currentHeapSize],
    );
    this.cmd("CreateLabel", this.descriptLabel2, insertedValue, 120, 45, 1);
    if (this.currentHeapSize > 1) {
      this.cmd(
        "Connect",
        this.circleObjs[Math.floor(this.currentHeapSize / 2)],
        this.circleObjs[this.currentHeapSize],
      );
    }

    this.cmd(
      "Move",
      this.descriptLabel2,
      this.HeapXPositions[this.currentHeapSize],
      this.HeapYPositions[this.currentHeapSize],
    );
    this.cmd("Step");
    this.cmd("SetText", this.circleObjs[this.currentHeapSize], insertedValue);
    this.cmd("delete", this.descriptLabel2);
    this.cmd("SetText", this.arrayRects[this.currentHeapSize], insertedValue);

    var currentIndex = this.currentHeapSize;
    var parentIndex = Math.floor(currentIndex / 2);
    this.setIndexHighlight(currentIndex, 1);

    return this.commands;
  }

  swapElements() {
    this.commands = new Array();

    var currentIndex = this.holdingIndex;
    var parentIndex = Math.floor(currentIndex / 2);

    if (currentIndex > 1) {
      this.setIndexHighlight(parentIndex, 1);
      this.swap(currentIndex, parentIndex);
      currentIndex = parentIndex;
      parentIndex = Math.floor(parentIndex / 2);
      this.setIndexHighlight(this.holdingIndex, 0);
    }

    this.holdingIndex = currentIndex;
    return this.commands;
  }

  done(message) {
    this.commands = new Array();
    this.setIndexHighlight(this.holdingIndex, 0);
    if (message) {
      this.cmd("SetText", this.descriptLabel1, message);
    }
    return this.commands;
  }

  clear() {
    this.commands = new Array();
    this.setIndexHighlight(this.holdingIndex, 0);
    while (this.currentHeapSize > 0) {
      this.cmd("Delete", this.circleObjs[this.currentHeapSize]);
      this.cmd("SetText", this.arrayRects[this.currentHeapSize], "");
      this.currentHeapSize--;
    }
    this.cmd("SetText", this.arrayRects[0], "-INF");
    return this.commands;
  }

  disableAllExceptReset() {
    this.insertButton.disabled = true;
    this.swapButton.disabled = true;
    this.doneButton.disabled = false;
    this.resetButton.disabled = !!this.animationManager.currentlyAnimating; // no Reset mid-animation
  }

  enableAllButtons() {
    this.insertButton.disabled = false;
    this.swapButton.disabled = false;
    this.doneButton.disabled = false;
    this.resetButton.disabled = !!this.animationManager.currentlyAnimating; // no Reset mid-animation
  }

  disableUI(event) {
    // Reset during an animation deleted objects the animation still used.
    this.resetButton.disabled = true;
    this.insertButton.disabled = true;
    this.swapButton.disabled = true;
    this.doneButton.disabled = true;
  }

  enableUI(event) {
    // Callbacks also call this right after starting an animation; the button
    // states are applied when the animation ends instead.
    if (this.animationManager.currentlyAnimating) return;
    this.resetButton.disabled = !!this.animationManager.currentlyAnimating; // no Reset mid-animation
    if (this.questionState == 0) {
      this.insertButton.disabled = this.currentHeapSize >= ARRAY_SIZE - 1;
      this.swapButton.disabled = true;
      this.doneButton.disabled = true;
    } else {
      this.insertButton.disabled = true;
      this.swapButton.disabled = false;
      this.doneButton.disabled = false;
    }
  }
}

var currentAlg;

function init() {
  var animManag = initCanvas();
  currentAlg = new Heap(animManag, canvas.width, canvas.height);
}

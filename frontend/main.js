console.log("main.js loaded");

// ====================== 1. STATE ======================
const STATE = {
  driver: {
    id: "DRV001",
    status: "IDLE", // "IDLE" | "BUSY"
  },

  suggestedOrders: {
    list: [],
    state: "WAITING", // WAITING | FOUND | ERROR
    canRefresh: false,
  },

  driverOrders: {
    activeOrderId: null,
    all: [],
  },

  ui: {
    loading: false,
    disabled: false,
    error: null,
  },
};

// ====================== 2. DOM HELPERS ======================
function hideAllSuggestedOrders() {
  document
    .querySelectorAll("#suggested-orders [data-state]")
    .forEach((el) => el.classList.add("hidden"));
}

function hideAllDriverIdleSuggestedStates() {
  document
    .querySelectorAll(
      '#driver-state [data-state="idle"] [data-suggested_state]'
    )
    .forEach((el) => el.classList.add("hidden"));
}

// ====================== 3. SUGGESTED ORDERS STATES ======================
function showWaiting() {
  // LEFT
  hideAllSuggestedOrders();
  document
    .querySelector('#suggested-orders [data-state="waiting"]')
    .classList.remove("hidden");

  // RIGHT
  const idle = document.querySelector('#driver-state [data-state="idle"]');
  idle.classList.remove("hidden");

  hideAllDriverIdleSuggestedStates();
  idle
    .querySelector('[data-suggested_state="waiting"]')
    .classList.remove("hidden");
}

function showError() {
  // LEFT
  hideAllSuggestedOrders();
  document
    .querySelector('#suggested-orders [data-state="error"]')
    .classList.remove("hidden");

  // RIGHT
  const idle = document.querySelector('#driver-state [data-state="idle"]');
  idle.classList.remove("hidden");

  hideAllDriverIdleSuggestedStates();
  idle
    .querySelector('[data-suggested_state="error"]')
    .classList.remove("hidden");
}

function showFound() {
  // LEFT
  hideAllSuggestedOrders();
  document
    .querySelector('#suggested-orders [data-state="found"]')
    .classList.remove("hidden");

  // RIGHT
  const idle = document.querySelector('#driver-state [data-state="idle"]');
  idle.classList.remove("hidden");

  hideAllDriverIdleSuggestedStates();
  idle
    .querySelector('[data-suggested_state="found"]')
    .classList.remove("hidden");
}

// ====================== 4. DRIVER STATE ======================
function hideBusy() {
  document
    .querySelector('#driver-state [data-state="busy"]')
    .classList.add("hidden");

  document.getElementById("suggested-orders").classList.remove("hidden");
  document.getElementById("active-order-info").classList.add("hidden");
}

function showBusy() {
  document
    .querySelector('#driver-state [data-state="busy"]')
    .classList.remove("hidden");

  document.getElementById("suggested-orders").classList.add("hidden");
  document.getElementById("active-order-info").classList.remove("hidden");
}

function hideIdle() {
  document
    .querySelector('#driver-state [data-state="idle"]')
    .classList.add("hidden");
}

function showIdle() {
  const idle = document.querySelector('#driver-state [data-state="idle"]');
  idle.classList.remove("hidden");

  hideAllDriverIdleSuggestedStates();

  if (STATE.suggestedOrders.state === "WAITING") {
    idle
      .querySelector('[data-suggested_state="waiting"]')
      .classList.remove("hidden");
  }

  if (STATE.suggestedOrders.state === "FOUND") {
    idle
      .querySelector('[data-suggested_state="found"]')
      .classList.remove("hidden");
  }

  if (STATE.suggestedOrders.state === "ERROR") {
    idle
      .querySelector('[data-suggested_state="error"]')
      .classList.remove("hidden");
  }
}

// ====================== 5. STATE TRANSITION (GIỮ NGUYÊN) ======================
function handleChangeState() {
  if (STATE.driver.status === "IDLE") {
    hideBusy();
    showIdle();

    if (STATE.suggestedOrders.state === "WAITING") {
      showWaiting();
      STATE.suggestedOrders.state = "ERROR";
    } else if (STATE.suggestedOrders.state === "ERROR") {
      showError();
      STATE.suggestedOrders.state = "FOUND";
    } else if (STATE.suggestedOrders.state === "FOUND") {
      showFound();

      STATE.suggestedOrders.state = "WAITING";
      STATE.driver.status = "BUSY";
    }
  } else if (STATE.driver.status === "BUSY") {
    hideIdle();
    showBusy();

    STATE.driver.status = "IDLE";
  }
}

// ====================== 6. EVENT ======================
document.body.addEventListener("click", () => {
  handleChangeState();
});

// ====================== 7. INIT ======================
hideBusy();
showIdle();
showWaiting();

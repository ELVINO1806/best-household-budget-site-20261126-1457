/* Dompet Keluarga — main wiring for every page.
   One script, four jobs, each in its own function:
   navigation, the 50/30/20 planner, the income-expense tracker,
   and the small savings helper on the tips page. */

(function () {
  "use strict";

  var FIGURES = window.BUDGET_FIGURES;

  function formatRupiah(amount) {
    return "Rp" + Math.round(amount).toLocaleString("id-ID");
  }

  function parseAmount(value) {
    var n = parseFloat(String(value).replace(/[^0-9.]/g, ""));
    return isNaN(n) ? 0 : n;
  }

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  /* ---- navigation: highlight the current page, open the phone menu ---- */
  function wireNavigation() {
    var page = document.body.getAttribute("data-page");
    document.querySelectorAll(".main-nav a").forEach(function (link) {
      if (link.getAttribute("data-nav") === page) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
    var button = $("#menu-button");
    var nav = $("#main-nav");
    if (button && nav) {
      button.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
        button.textContent = open ? "Tutup menu" : "Menu";
      });
    }
  }

  /* ---- dashboard: draw the chart, fill the reference figures ---- */
  function wireDashboard() {
    var chartBox = $("#allocation-chart");
    if (chartBox && window.drawAllocationChart) {
      window.drawAllocationChart(chartBox);
    }
    var fund = FIGURES.emergencyFund;
    var fill = $("#emergency-fill");
    if (fill) {
      fill.style.width = Math.round(100 * fund.saved / fund.target) + "%";
    }
    var fundText = $("#emergency-text");
    if (fundText) {
      fundText.textContent = "Terkumpul " + formatRupiah(fund.saved) + " dari target "
        + formatRupiah(fund.target) + " (" + fund.targetMonths
        + " bulan pengeluaran) — " + Math.round(100 * fund.saved / fund.target) + "%.";
    }
  }

  /* ---- planner: 50/30/20 calculator + savings-goal planner ---- */
  function wirePlanner() {
    var incomeInput = $("#income-input");
    if (!incomeInput) return;

    var needsOut = $("#needs-amount");
    var wantsOut = $("#wants-amount");
    var saveOut = $("#save-amount");
    var barNeeds = $("#bar-needs");
    var barWants = $("#bar-wants");
    var barSave = $("#bar-save");
    var verdict = $("#planner-verdict");

    function updateCalculator() {
      var income = parseAmount(incomeInput.value);
      var needs = income * 0.5;
      var wants = income * 0.3;
      var save = income * 0.2;
      needsOut.textContent = formatRupiah(needs);
      wantsOut.textContent = formatRupiah(wants);
      saveOut.textContent = formatRupiah(save);
      barNeeds.style.width = "50%";
      barWants.style.width = "30%";
      barSave.style.width = "20%";
      if (income <= 0) {
        verdict.textContent = "Masukkan penghasilan bulanan di atas untuk melihat pembagiannya.";
      } else if (income < 5396761) {
        verdict.textContent = "Penghasilan ini di bawah UMP Jakarta 2025 (Rp5.396.761). "
          + "Tabungan 20%-nya " + formatRupiah(save)
          + " — tetap sisihkan dulu di awal bulan, berapa pun jumlahnya.";
      } else {
        verdict.textContent = "Dengan penghasilan " + formatRupiah(income)
          + ", sisihkan " + formatRupiah(save)
          + " untuk tabungan di awal bulan, sebelum belanja keinginan.";
      }
    }

    incomeInput.addEventListener("input", updateCalculator);
    document.querySelectorAll("[data-income-preset]").forEach(function (button) {
      button.addEventListener("click", function () {
        incomeInput.value = button.getAttribute("data-income-preset");
        updateCalculator();
        incomeInput.focus();
      });
    });
    updateCalculator();

    /* Savings-goal planner: target and monthly saving give the months. */
    var targetInput = $("#goal-target");
    var monthlyInput = $("#goal-monthly");
    var goalOut = $("#goal-result");
    if (targetInput && monthlyInput && goalOut) {
      var monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      function updateGoal() {
        var target = parseAmount(targetInput.value);
        var monthly = parseAmount(monthlyInput.value);
        if (target <= 0 || monthly <= 0) {
          goalOut.textContent = "Isi target dan tabungan bulanan untuk melihat berapa bulan yang dibutuhkan.";
          return;
        }
        var months = Math.ceil(target / monthly);
        var finish = new Date();
        finish.setMonth(finish.getMonth() + months);
        goalOut.textContent = "Butuh " + months + " bulan ("
          + formatRupiah(monthly) + " x " + months + " = "
          + formatRupiah(monthly * months) + "). Selesai sekitar "
          + monthNames[finish.getMonth()] + " " + finish.getFullYear() + ".";
      }
      targetInput.addEventListener("input", updateGoal);
      monthlyInput.addEventListener("input", updateGoal);
      document.querySelectorAll("[data-goal-preset]").forEach(function (button) {
        button.addEventListener("click", function () {
          targetInput.value = button.getAttribute("data-goal-preset");
          updateGoal();
        });
      });
      updateGoal();
    }
  }

  /* ---- tracker: seeded table, add/remove rows, live totals ---- */
  var KIND_LABELS = {
    income: "Pemasukan",
    needs: "Kebutuhan",
    wants: "Keinginan",
    save: "Tabungan"
  };

  function wireTracker() {
    var tbody = $("#tracker-body");
    if (!tbody) return;
    var rows = FIGURES.seedRows.map(function (row) {
      return { desc: row.desc, kind: row.kind, amount: row.amount };
    });

    var totalIncome = $("#total-income");
    var totalNeeds = $("#total-needs");
    var totalWants = $("#total-wants");
    var totalSave = $("#total-save");
    var totalSpent = $("#total-spent");
    var balance = $("#balance");
    var unallocated = $("#unallocated");

    function renderRows() {
      tbody.innerHTML = "";
      rows.forEach(function (row, index) {
        var tr = document.createElement("tr");
        var desc = document.createElement("td");
        desc.textContent = row.desc;
        var kind = document.createElement("td");
        var tag = document.createElement("span");
        tag.className = "tag tag-" + row.kind;
        tag.textContent = KIND_LABELS[row.kind];
        kind.appendChild(tag);
        var amount = document.createElement("td");
        amount.className = "num";
        amount.textContent = formatRupiah(row.amount);
        var action = document.createElement("td");
        var remove = document.createElement("button");
        remove.type = "button";
        remove.className = "danger";
        remove.textContent = "Hapus";
        remove.setAttribute("aria-label", "Hapus baris " + row.desc);
        remove.addEventListener("click", function () {
          rows.splice(index, 1);
          renderRows();
        });
        action.appendChild(remove);
        tr.appendChild(desc);
        tr.appendChild(kind);
        tr.appendChild(amount);
        tr.appendChild(action);
        tbody.appendChild(tr);
      });
      updateTotals();
    }

    function sumKind(kind) {
      return rows.reduce(function (sum, row) {
        return row.kind === kind ? sum + row.amount : sum;
      }, 0);
    }

    function updateTotals() {
      var income = sumKind("income");
      var needs = sumKind("needs");
      var wants = sumKind("wants");
      var save = sumKind("save");
      var spent = needs + wants;
      var rest = income - spent;
      totalIncome.textContent = formatRupiah(income);
      totalNeeds.textContent = formatRupiah(needs);
      totalWants.textContent = formatRupiah(wants);
      totalSave.textContent = formatRupiah(save);
      totalSpent.textContent = formatRupiah(spent);
      balance.textContent = formatRupiah(rest);
      unallocated.textContent = formatRupiah(rest - save);
    }

    var form = $("#add-row-form");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var desc = $("#row-desc").value.trim();
      var kind = $("#row-kind").value;
      var amount = parseAmount($("#row-amount").value);
      if (!desc || amount <= 0) {
        $("#add-row-error").textContent = "Isi keterangan dan jumlah yang lebih dari Rp0.";
        return;
      }
      $("#add-row-error").textContent = "";
      rows.push({ desc: desc, kind: kind, amount: amount });
      renderRows();
      form.reset();
      $("#row-desc").focus();
    });

    var resetButton = $("#reset-tracker");
    resetButton.addEventListener("click", function () {
      rows = FIGURES.seedRows.map(function (row) {
        return { desc: row.desc, kind: row.kind, amount: row.amount };
      });
      renderRows();
    });

    renderRows();
  }

  /* ---- tips page: monthly saving turned into yearly totals ---- */
  function wireTipsSaver() {
    var input = $("#saver-monthly");
    if (!input) return;
    var out = $("#saver-result");
    function updateSaver() {
      var monthly = parseAmount(input.value);
      if (monthly <= 0) {
        out.textContent = "Masukkan jumlah yang bisa dihemat tiap bulan.";
        return;
      }
      out.textContent = "Setahun: " + formatRupiah(monthly * 12)
        + ". Lima tahun: " + formatRupiah(monthly * 60)
        + " — tanpa bunga, hanya dari konsisten menyisihkan.";
    }
    input.addEventListener("input", updateSaver);
    updateSaver();
  }

  /* ---- reference figures: same list on dashboard and tips ---- */
  function wireReferences() {
    document.querySelectorAll("[data-references]").forEach(function (list) {
      list.innerHTML = "";
      FIGURES.references.forEach(function (ref) {
        var item = document.createElement("li");
        var label = document.createElement("strong");
        label.textContent = ref.label + ": ";
        item.appendChild(label);
        item.appendChild(document.createTextNode(ref.value + " — " + ref.source + ", " + ref.year + "."));
        list.appendChild(item);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    wireNavigation();
    wireDashboard();
    wirePlanner();
    wireTracker();
    wireTipsSaver();
    wireReferences();
  });
})();

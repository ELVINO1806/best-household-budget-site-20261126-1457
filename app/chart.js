/* Dompet Keluarga — allocation donut chart.
   Draws the 50/30/20 split as inline SVG from the figures file.
   No network, no library: plain geometry, one function per job. */

(function () {
  var SIZE = 220;
  var CENTER = SIZE / 2;
  var RADIUS = 88;
  var INNER = 56;

  function polar(angleDegrees, radius) {
    var radians = (angleDegrees - 90) * Math.PI / 180;
    return {
      x: CENTER + radius * Math.cos(radians),
      y: CENTER + radius * Math.sin(radians)
    };
  }

  function donutSlice(startAngle, endAngle, color) {
    var outerStart = polar(startAngle, RADIUS);
    var outerEnd = polar(endAngle, RADIUS);
    var innerEnd = polar(endAngle, INNER);
    var innerStart = polar(startAngle, INNER);
    var largeArc = (endAngle - startAngle) > 180 ? 1 : 0;
    var d = "M " + outerStart.x.toFixed(2) + " " + outerStart.y.toFixed(2)
      + " A " + RADIUS + " " + RADIUS + " 0 " + largeArc + " 1 "
      + outerEnd.x.toFixed(2) + " " + outerEnd.y.toFixed(2)
      + " L " + innerEnd.x.toFixed(2) + " " + innerEnd.y.toFixed(2)
      + " A " + INNER + " " + INNER + " 0 " + largeArc + " 0 "
      + innerStart.x.toFixed(2) + " " + innerStart.y.toFixed(2) + " Z";
    return '<path d="' + d + '" fill="' + color + '" stroke="#faf6ee" stroke-width="2"></path>';
  }

  function formatRupiah(amount) {
    return "Rp" + amount.toLocaleString("id-ID");
  }

  /* Builds the donut plus legend inside the given container element. */
  function drawAllocationChart(container) {
    var data = window.BUDGET_FIGURES;
    var buckets = data.buckets;
    var total = data.household.income;
    var mode = "rupiah";
    var selected = -1;

    var svgParts = [];
    svgParts.push('<svg viewBox="0 0 ' + SIZE + ' ' + SIZE + '" width="' + SIZE + '" height="' + SIZE
      + '" role="img" aria-label="Diagram alokasi anggaran 50 30 20">');
    var angle = 0;
    buckets.forEach(function (bucket, index) {
      var sweep = bucket.percent * 3.6;
      svgParts.push(donutSlice(angle, angle + sweep, bucket.color));
      angle += sweep;
    });
    svgParts.push('<text id="chart-center-top" x="' + CENTER + '" y="' + (CENTER - 8)
      + '" text-anchor="middle" font-size="15" fill="#5c6b60">Pemasukan</text>');
    svgParts.push('<text id="chart-center-value" x="' + CENTER + '" y="' + (CENTER + 16)
      + '" text-anchor="middle" font-size="17" font-weight="700" fill="#14532d">'
      + formatRupiah(total) + '</text>');
    svgParts.push("</svg>");

    var legend = '<ul class="chart-legend">';
    buckets.forEach(function (bucket, index) {
      legend += '<li data-index="' + index + '" tabindex="0">'
        + '<span><span class="dot" style="background:' + bucket.color + '"></span>'
        + bucket.label + ' (' + bucket.percent + '%)</span>'
        + '<strong class="legend-amount" data-amount="' + bucket.amount + '">'
        + formatRupiah(bucket.amount) + '</strong></li>';
    });
    legend += "</ul>";

    container.innerHTML = '<div class="chart-wrap">' + svgParts.join("")
      + legend + "</div>"
      + '<div class="chart-controls" role="group" aria-label="Tampilan diagram">'
      + '<button type="button" class="secondary active" data-mode="rupiah">Tampilkan rupiah</button>'
      + '<button type="button" class="secondary" data-mode="percent">Tampilkan persen</button>'
      + "</div>"
      + '<p class="chart-detail" id="chart-detail">Total pemasukan keluarga contoh: '
      + formatRupiah(total) + ' per bulan. Klik salah satu bagian diagram untuk melihat rinciannya.</p>';

    var detail = container.querySelector("#chart-detail");
    var centerValue = container.querySelector("#chart-center-value");
    var centerTop = container.querySelector("#chart-center-top");

    function refreshAmounts() {
      container.querySelectorAll(".legend-amount").forEach(function (node, index) {
        var bucket = buckets[index];
        node.textContent = mode === "rupiah" ? formatRupiah(bucket.amount) : bucket.percent + "%";
      });
    }

    function selectBucket(index) {
      selected = index;
      container.querySelectorAll(".chart-legend li").forEach(function (node, i) {
        node.classList.toggle("selected", i === index);
      });
      if (index < 0) {
        centerTop.textContent = "Pemasukan";
        centerValue.textContent = formatRupiah(total);
        detail.textContent = "Total pemasukan keluarga contoh: " + formatRupiah(total)
          + " per bulan. Klik salah satu bagian diagram untuk melihat rinciannya.";
        return;
      }
      var bucket = buckets[index];
      centerTop.textContent = bucket.label;
      centerValue.textContent = mode === "rupiah" ? formatRupiah(bucket.amount) : bucket.percent + "%";
      detail.textContent = bucket.label + ": " + formatRupiah(bucket.amount) + " per bulan ("
        + bucket.percent + "% dari pemasukan). " + bucket.hint + ".";
    }

    container.querySelectorAll(".chart-legend li").forEach(function (node) {
      node.addEventListener("click", function () {
        var index = parseInt(node.getAttribute("data-index"), 10);
        selectBucket(index === selected ? -1 : index);
      });
      node.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          node.click();
        }
      });
    });

    container.querySelectorAll(".chart-controls button").forEach(function (button) {
      button.addEventListener("click", function () {
        mode = button.getAttribute("data-mode");
        container.querySelectorAll(".chart-controls button").forEach(function (b) {
          b.classList.toggle("active", b === button);
        });
        refreshAmounts();
        selectBucket(selected);
      });
    });
  }

  window.drawAllocationChart = drawAllocationChart;
})();

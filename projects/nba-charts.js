
/* =========================================
   NBA SHOT MODEL VISUALIZATIONS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  if (typeof Chart === "undefined") {
    return;
  }

  const navy = "#071526";
  const gold = "#d9aa4f";
  const muted = "#465568";
  const gridColor = "rgba(7, 21, 38, 0.08)";

  Chart.defaults.font.family = "Arial, Helvetica, sans-serif";
  Chart.defaults.color = muted;

  /* FEATURE IMPORTANCE CHART */

  const featureChart = document.getElementById(
    "featureImportanceChart"
  );

  if (featureChart) {

    new Chart(featureChart, {

      type: "bar",

      data: {
        labels: [
          "Shot Distance",
          "Shot Type",
          "Shooter Speed",
          "Contesting Defender Distance",
          "Defender Distance (0.5s)",
          "Horizontal Shot Location"
        ],

        datasets: [{
          label: "Permutation Importance",

          data: [
            0.1490,
            0.0116,
            0.0088,
            0.0086,
            0.0041,
            0.0026
          ],

          backgroundColor: [
            gold,
            navy,
            navy,
            navy,
            navy,
            navy
          ],

          borderRadius: 6,
          borderSkipped: false
        }]
      },

      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: false
          },

          tooltip: {
            callbacks: {
              label: function (context) {
                return "Importance: " +
                  context.raw.toFixed(4);
              }
            }
          }
        },

        scales: {
          x: {
            beginAtZero: true,

            title: {
              display: true,
              text: "Permutation Importance"
            },

            grid: {
              color: gridColor
            }
          },

          y: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  /* CROSS-VALIDATION CHART */

  const validationChart = document.getElementById(
    "crossValidationChart"
  );

  if (validationChart) {

    new Chart(validationChart, {

      type: "line",

      data: {
        labels: [
          "Fold 1",
          "Fold 2",
          "Fold 3",
          "Fold 4",
          "Fold 5"
        ],

        datasets: [

          {
            label: "Validation AUC",

            data: [
              0.6733,
              0.6703,
              0.6711,
              0.6727,
              0.6676
            ],

            borderColor: navy,
            backgroundColor: gold,
            pointBackgroundColor: gold,
            pointBorderColor: navy,
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 9,
            borderWidth: 3,
            tension: 0,
            fill: false
          },

          {
            label: "Mean AUC",

            data: [
              0.6710,
              0.6710,
              0.6710,
              0.6710,
              0.6710
            ],

            borderColor: gold,
            borderDash: [6, 6],
            borderWidth: 2,
            pointRadius: 0,
            fill: false
          }

        ]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        interaction: {
          mode: "index",
          intersect: false
        },

        plugins: {
          legend: {
            position: "bottom"
          },

          tooltip: {
            callbacks: {
              label: function (context) {
                return context.dataset.label +
                  ": " + context.raw.toFixed(4);
              }
            }
          }
        },

        scales: {
          y: {
            min: 0.66,
            max: 0.68,

            title: {
              display: true,
              text: "Area Under the ROC Curve"
            },

            ticks: {
              stepSize: 0.005
            },

            grid: {
              color: gridColor
            }
          },

          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

});

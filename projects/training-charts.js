/* =========================================
   TRAINING READINESS DASHBOARD
   Synthetic Portfolio Demonstration
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    const dashboard = document.getElementById("trainingDashboard");

    if (!dashboard) return;

    if (typeof Chart === "undefined") {
        console.error("Chart.js failed to load.");
        return;
    }

    /* =====================================
       CONFIGURATION
       ===================================== */

    const colors = {
        navy: "#071526",
        gold: "#d9aa4f",
        cream: "#f7f2e9",
        green: "#166534",
        amber: "#d97706",
        red: "#b91c1c",
        gray: "#64748b",
        grid: "#e5e7eb"
    };

    const departments = [
        { name: "Department A", personnel: 120, target: 0.94 },
        { name: "Department B", personnel: 105, target: 0.89 },
        { name: "Department C", personnel: 95, target: 0.83 },
        { name: "Department D", personnel: 100, target: 0.96 },
        { name: "Department E", personnel: 80, target: 0.87 }
    ];

    const trainingRequirements = [
        "Training 01",
        "Training 02",
        "Training 03",
        "Training 04",
        "Training 05",
        "Training 06",
        "Training 07",
        "Training 08"
    ];

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June"
    ];

    const records = [];

    let personnelID = 1;

    let seed = 2026;

    /* =====================================
       REPRODUCIBLE RANDOM NUMBER GENERATOR
       ===================================== */

    function random() {

        seed = (seed * 16807) % 2147483647;

        return (seed - 1) / 2147483646;

    }

    /* =====================================
       GENERATE SYNTHETIC DATA
       ===================================== */

    departments.forEach(department => {

        for (
            let person = 0;
            person < department.personnel;
            person++
        ) {

            const currentID = personnelID++;

            trainingRequirements.forEach(requirement => {

                const probability = random();

                let status;
                let completionMonth = null;

                if (probability < department.target) {

                    status = "Completed";

                    completionMonth = Math.min(
                        5,
                        Math.floor(random() * 6)
                    );

                } else if (random() < 0.55) {

                    status = "Pending";

                } else {

                    status = "Overdue";

                }

                records.push({

                    personnelID: currentID,

                    department: department.name,

                    requirement: requirement,

                    status: status,

                    completionMonth: completionMonth

                });

            });

        }

    });

    /* =====================================
       CALCULATE PERFORMANCE METRICS
       ===================================== */

    function calculateMetrics(data) {

        const personnel = new Set(
            data.map(record => record.personnelID)
        );

        const completed = data.filter(
            record => record.status === "Completed"
        ).length;

        const pending = data.filter(
            record => record.status === "Pending"
        ).length;

        const overdue = data.filter(
            record => record.status === "Overdue"
        ).length;

        const personnelCompliance = new Map();

        data.forEach(record => {

            if (!personnelCompliance.has(record.personnelID)) {

                personnelCompliance.set(
                    record.personnelID,
                    true
                );

            }

            if (record.status !== "Completed") {

                personnelCompliance.set(
                    record.personnelID,
                    false
                );

            }

        });

        const compliantPersonnel = Array.from(
            personnelCompliance.values()
        ).filter(Boolean).length;

        return {

            personnel: personnel.size,

            totalRequirements: data.length,

            completed: completed,

            pending: pending,

            overdue: overdue,

            completionRate: data.length
                ? completed / data.length * 100
                : 0,

            complianceRate: personnel.size
                ? compliantPersonnel / personnel.size * 100
                : 0

        };

    }

    /* =====================================
       FORMAT VALUES
       ===================================== */

    function formatNumber(value) {

        return value.toLocaleString("en-US");

    }

    function formatPercent(value) {

        return value.toFixed(1) + "%";

    }

    function readinessClass(value) {

        if (value >= 95) return "readiness-high";

        if (value >= 85) return "readiness-medium";

        return "readiness-low";

    }

    /* =====================================
       CHART CONFIGURATION
       ===================================== */

    Chart.defaults.font.family =
        "Arial, Helvetica, sans-serif";

    Chart.defaults.color = colors.gray;

    const chartOptions = {

        responsive: true,

        maintainAspectRatio: false,

        animation: {
            duration: 500
        }

    };

    /* =====================================
       DEPARTMENT BAR CHART
       ===================================== */

    const departmentChart = new Chart(

        document.getElementById("departmentChart"),

        {

            type: "bar",

            data: {

                labels: [],

                datasets: [{

                    label: "Completion Rate",

                    data: [],

                    backgroundColor: colors.navy,

                    borderRadius: 5,

                    maxBarThickness: 55

                }]

            },

            options: {

                ...chartOptions,

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {

                        callbacks: {

                            label: context =>
                                formatPercent(context.raw)

                        }

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        max: 100,

                        ticks: {

                            callback: value => value + "%"

                        },

                        grid: {
                            color: colors.grid
                        }

                    },

                    x: {

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }

    );

    /* =====================================
       TRAINING STATUS DOUGHNUT CHART
       ===================================== */

    const statusChart = new Chart(

        document.getElementById("trainingStatusChart"),

        {

            type: "doughnut",

            data: {

                labels: [
                    "Completed",
                    "Pending",
                    "Overdue"
                ],

                datasets: [{

                    data: [],

                    backgroundColor: [
                        colors.navy,
                        colors.gold,
                        colors.red
                    ],

                    borderColor: "#ffffff",

                    borderWidth: 3

                }]

            },

            options: {

                ...chartOptions,

                cutout: "65%",

                plugins: {

                    legend: {

                        position: "bottom"

                    },

                    tooltip: {

                        callbacks: {

                            label: function (context) {

                                const total =
                                    context.dataset.data.reduce(
                                        (sum, value) => sum + value,
                                        0
                                    );

                                const percentage = total
                                    ? context.raw / total * 100
                                    : 0;

                                return context.label
                                    + ": "
                                    + formatNumber(context.raw)
                                    + " ("
                                    + formatPercent(percentage)
                                    + ")";

                            }

                        }

                    }

                }

            }

        }

    );

    /* =====================================
       MONTHLY COMPLETION TREND
       ===================================== */

    const trendChart = new Chart(

        document.getElementById("completionTrendChart"),

        {

            type: "line",

            data: {

                labels: months,

                datasets: [{

                    label: "Cumulative Completion Rate",

                    data: [],

                    borderColor: colors.navy,

                    backgroundColor: "rgba(217,170,79,0.18)",

                    borderWidth: 3,

                    pointBackgroundColor: colors.gold,

                    pointBorderColor: colors.navy,

                    pointRadius: 5,

                    tension: 0.3,

                    fill: true

                }]

            },

            options: {

                ...chartOptions,

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {

                        callbacks: {

                            label: context =>
                                formatPercent(context.raw)

                        }

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        max: 100,

                        ticks: {

                            callback: value => value + "%"

                        },

                        grid: {
                            color: colors.grid
                        }

                    },

                    x: {

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }

    );

    /* =====================================
       UPDATE DASHBOARD
       ===================================== */

    function updateDashboard(selectedDepartment) {

        const filteredRecords =
            selectedDepartment === "all"

                ? records

                : records.filter(record =>
                    record.department === selectedDepartment
                );

        const metrics = calculateMetrics(filteredRecords);

        /* KPI CARDS */

        document.getElementById("totalPersonnel")
            .textContent = formatNumber(metrics.personnel);

        document.getElementById("trainingCompletion")
            .textContent = formatPercent(metrics.completionRate);

        document.getElementById("personnelCompliance")
            .textContent = formatPercent(metrics.complianceRate);

        document.getElementById("overdueRequirements")
            .textContent = formatNumber(metrics.overdue);

        /* DEPARTMENT SUMMARY */

        const visibleDepartments =
            selectedDepartment === "all"

                ? departments

                : departments.filter(department =>
                    department.name === selectedDepartment
                );

        const summaries = visibleDepartments.map(department => {

            const departmentRecords = records.filter(record =>
                record.department === department.name
            );

            return {

                name: department.name,

                ...calculateMetrics(departmentRecords)

            };

        });

        /* UPDATE BAR CHART */

        departmentChart.data.labels =
            summaries.map(item => item.name);

        departmentChart.data.datasets[0].data =
            summaries.map(item => item.completionRate);

        departmentChart.update();

        /* UPDATE STATUS CHART */

        statusChart.data.datasets[0].data = [

            metrics.completed,

            metrics.pending,

            metrics.overdue

        ];

        statusChart.update();

        /* UPDATE TREND CHART */

        trendChart.data.datasets[0].data = months.map(

            (month, monthIndex) => {

                const completedByMonth =
                    filteredRecords.filter(record =>

                        record.status === "Completed"

                        && record.completionMonth <= monthIndex

                    ).length;

                return filteredRecords.length

                    ? completedByMonth
                        / filteredRecords.length * 100

                    : 0;

            }

        );

        trendChart.update();

        /* UPDATE SUMMARY TABLE */

        const tableBody =
            document.getElementById("departmentSummaryBody");

        tableBody.innerHTML = summaries.map(item => `

            <tr>

                <td>${item.name}</td>

                <td>${formatNumber(item.personnel)}</td>

                <td>${formatNumber(item.totalRequirements)}</td>

                <td>${formatNumber(item.completed)}</td>

                <td>${formatNumber(item.pending)}</td>

                <td>${formatNumber(item.overdue)}</td>

                <td>

                    <span class="${readinessClass(
                        item.completionRate
                    )}">

                        ${formatPercent(item.completionRate)}

                    </span>

                </td>

                <td>

                    ${formatPercent(item.complianceRate)}

                </td>

            </tr>

        `).join("");

    }

    /* =====================================
       DEPARTMENT FILTER
       ===================================== */

    const departmentFilter =
        document.getElementById("departmentFilter");

    departmentFilter.addEventListener("change", function () {

        updateDashboard(this.value);

    });

    /* =====================================
       INITIAL DASHBOARD LOAD
       ===================================== */

    updateDashboard("all");

    console.log(
        "Synthetic training records generated:",
        records.length
    );

});
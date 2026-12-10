import React from "react";
import { Line } from "react-chartjs-2";
import annotationPlugin from "chartjs-plugin-annotation";
import Chart from "chart.js/auto";

Chart.register(annotationPlugin);

function LineGraph({ chartData, threshold }) {

    const propensitiesNum = [];
    for (let i = 1; i < chartData.length; i++) {
        propensitiesNum.push(i);
    };

    const data = {
        labels: propensitiesNum,
        datasets: [{
            label: "Propensities",
            data: chartData,
        }]
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: true,
            title: {
                display: true,
                text: "Prediction Line Graph"
            },
            annotation: {
                annotations: {
                    line1: {
                        type: "line",
                        label: {
                            display: true,
                            content: "Threshold",
                            position: "end",
                        },
                        yMin: threshold,
                        yMax: threshold,
                        borderColor: "black",
                        borderWidth: 1,
                    }
                }
            }
        },
        scales: {
            y: {
                title: {
                    display: true,
                    text: "Propensity Score"
                }
            },
            x: {
                title: {
                    display: true,
                    text: "Window Start Position"
                }
            }
        }
    }

    return (
        <div style={{ width: "100%", height: "100%" }}>
            <Line
                data={data}
                options={options}
            />
        </div>
    );
}

export default LineGraph;
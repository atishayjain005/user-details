import React from "react";
import useUsers from "../../data/useUsers";
import DataState from "../../data/DataState";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Chart() {
  const result = useUsers();
  const { users: state } = result;
  const labels = [];
  const content = [];
  if (result.loading || result.error || !state.length) return <DataState {...result} />;

  state.forEach((data) => {
    labels.push(data.first_name);
    content.push(data.salary);
  });

  const data = {
    labels: labels,
    datasets: [
      {
        data: content,
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
          "rgba(75, 192, 192, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(255, 159, 64, 0.2)",
          "rgba(39,111,254,0.4)",
          "rgba(0,0,0,0.2)",
          "rgba(252,192,203,0.2)",
          "rgba(46,128,3,0.3)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
          "rgba(39,111,254,1)",
          "rgba(0,0,0,1)",
          "rgba(252,192,203,1)",
          "rgba(46,128,3,1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return <Pie data={data} />;
}

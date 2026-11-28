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


  state.forEach((data) => {
    labels.push(`${data.first_name} ${data.last_name}`);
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

  const total = state.reduce((sum, user) => sum + user.salary, 0);
  return <section aria-labelledby="chart-heading">
    <h1 id="chart-heading">Salary distribution</h1>
    <p>Values from the existing repository dataset; currency and reporting period are not specified.</p>
    <DataState {...result} />
    {!!state.length && <>
      {total > 0 ? <div className="chart-container"><Pie data={data} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} role="img" aria-label="Salary distribution. Exact values are listed below." /></div> : <p role="status">All salary values are zero; there are no proportions to chart.</p>}
      <h2>Chart values</h2>
      <dl className="chart-values">{state.map((user, index) => <div key={index}>
        <dt>{user.first_name} {user.last_name}</dt><dd>{user.salary.toLocaleString('en-US')}</dd>
      </div>)}</dl>
    </>}
  </section>;
}

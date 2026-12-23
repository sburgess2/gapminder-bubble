import { scaleLinear, scaleLog, scaleSqrt, max, scaleOrdinal, forceSimulation, forceCollide, forceX, forceY } from "d3";
import { AxisTop } from "./AxisTop";
import { AxisLeft } from "./AxisLeft";
import {data} from "./data";
import { SizeLegend, ColorLegend } from "./Legend";

const MARGIN = { top: 30, right: 30, bottom: 50, left: 60 };
const annotations = [
  "China",
  "India",
  "United States",
  "South Africa",
  "Botswana",
  "Japan",
  "Costa Rica",
  "Swaziland",
  "Cuba",
];
const width = 1000;
const height = 600;


export default function App() {
  const boundsWidth = width - MARGIN.left - MARGIN.right;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;

  const xScale = scaleLinear().domain([0, 50000]).range([0, boundsWidth]);
  const yScale = scaleLinear().domain([0, 85]).range([boundsHeight, 0]);
  const sizeScale = scaleSqrt()
    .domain([0, max(data, d => d.pop)])
    .range([2, 20]);
  const okabeIto = ["#F0E442", "#D55E00", "#009E73", "#0072B2", "#CC79A7"];
  const continents = [...new Set(data.map(d => d.continent))];
  const colorScale = scaleOrdinal()
  .domain(continents)
  .range(okabeIto);
  
  const bubbles = data.map((d) => {
  const x = xScale(d.gdpPercap);
  const y = yScale(d.lifeExp);
  return { x, y, fx: x, fy: y, ax: x, ay: y, size: sizeScale(d.pop) + 2 };
});

const labels = annotations.map((name) => {
  const d = data.find((row) => row.country === name);
  const x = xScale(d.gdpPercap);
  const y = yScale(d.lifeExp);
  return {
    name,
    ax: x,
    ay: y,
    x: x + sizeScale(d.pop) + 20,
    y: y - 10,
    size: name.length * 3 + 4,
  };
});

forceSimulation([...bubbles, ...labels])
  .force("collide", forceCollide((d) => d.size))
  .force("x", forceX((d) => d.ax).strength(0.05))
  .force("y", forceY((d) => d.ay).strength(0.05))
  .stop()
  .tick(300);

    return (
      <div style={{ width: width, margin: "0 auto" }}>
  <h2 style={{ textAlign: "left", paddingLeft: MARGIN.left, fontSize: "20px" }}>
      As a country's income increases life expectancy tends to increase untill it plateaus at approx $10,000 or A higher GDP per per person makes more of a difference to life expectancy in poorer countries </h2>
    <svg width={width} height={height}>
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
        {labels.map((l) => (
  <line key={l.name} x1={l.ax} y1={l.ay} x2={l.x} y2={l.y} stroke="#999999" />
))}
        {data.map((d, i) => (
          <circle
            key={i}
            cx={xScale(d.gdpPercap)}
            cy={yScale(d.lifeExp)}
            r={sizeScale(d.pop)}
            fill={colorScale(d.continent)}
            stroke={colorScale(d.continent)}
            strokeWidth={0.5}
            fillOpacity={0.5}
          />
           ))}
           {labels.map((l) => (
  <text 
  key={l.name} 
  x={l.x} 
  y={l.y + 4} 
  fontSize={11} 
  textAnchor="middle"
   stroke="white"
  strokeWidth={3}
  paintOrder="stroke">
    {l.name}
  </text>
))}
        

        <g transform={`translate(0, ${boundsHeight})`}>
          <AxisTop
            xScale={xScale}
            pixelsPerTick={120}
            boundsHeight={boundsHeight}
            label="GDP per capita"

          />
        </g>

        <AxisLeft
          yScale={yScale}
          pixelsPerTick={80}
          boundsWidth={boundsWidth}
          label="Life Expectancy"
        />
        <g transform={`translate(${boundsWidth - 130}, ${boundsHeight - 230})`}>
  <SizeLegend
    sizeScale={sizeScale}
    values={[1000000, 1000000000]}
  />
  </g>
  <g transform="translate(0, -15)">
  <ColorLegend colorScale={colorScale} />
</g>
      </g>
    </svg>
    </div>
  );
}
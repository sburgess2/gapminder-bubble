import { scaleLinear, scaleSqrt, max, scaleOrdinal, forceSimulation, forceCollide, forceX, forceY } from "d3";
import { AxisTop } from "./AxisTop";
import { AxisLeft } from "./AxisLeft";
import {data} from "./data";
import { SizeLegend, ColorLegend } from "./Legend";

const MARGIN = { top: 30, right: 30, bottom: 50, left: 60 };
const annotations = [
  { country: "China", dx: 0, dy: 0 },
  { country: "India", dx: 0, dy: 0 },
  { country: "United States", dx: 0, dy: 0 },
  { country: "South Africa", dx: 0, dy: 0 },
  { country: "Botswana", dx: 0, dy: 0 },
  { country: "Japan", dx: 0, dy: 0 },
  { country: "Costa Rica", dx: 0, dy: 0 },
  { country: "New Zealand", dx: 0, dy: 0 },
  { country: "Swaziland", dx: 0, dy: 0 },
  { country: "Cuba", dx: 0, dy: 0 },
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
  const okabeIto = ["#E69F00", "#56B4E9", "#009E73", "#0072B2", "#CC79A7"];
  const continents = [...new Set(data.map(d => d.continent))];
  const colorScale = scaleOrdinal()
  .domain(continents)
  .range(okabeIto);

    return (
      <div style={{ width: width, margin: "0 auto" }}>
  <h2 style={{ textAlign: "left", paddingLeft: MARGIN.left, fontSize: "20px" }}>
      People from richer countries tend to live longer, until a threshold </h2>
    <svg width={width} height={height}>
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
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

        {annotations.map((a) => {
  const d = data.find((row) => row.country === a.country);
  return (
    <text
      key={a.country}
      x={xScale(d.gdpPercap) + sizeScale(d.pop) + 4 + a.dx}
      y={yScale(d.lifeExp) + 4 + a.dy}
      fontSize={11}
    >
      {a.country}
    </text>
     );
})}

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
    values={[1000000, 10000000, 50000000, 200000000, 1000000000]}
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
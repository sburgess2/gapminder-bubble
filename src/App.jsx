import { scaleLinear, scaleSqrt, max, scaleOrdinal } from "d3";
import { AxisTop } from "./AxisTop";
import { AxisLeft } from "./AxisLeft";
import {data} from "./data";

const MARGIN = { top: 30, right: 30, bottom: 50, left: 60 };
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
    <svg width={width} height={height}>
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
        {data.map((d, i) => (
          <circle
            key={i}
            cx={xScale(d.gdpPercap)}
            cy={yScale(d.lifeExp)}
            r={sizeScale(d.pop)}
            fill={colorScale(d.continent)}
            opacity={0.7}
          />
        ))}

          <AxisTop
            xScale={xScale}
            pixelsPerTick={120}
            boundsHeight={boundsHeight}
          />

        <AxisLeft
          yScale={yScale}
          pixelsPerTick={80}
          boundsWidth={boundsWidth}
        />
      </g>
    </svg>
  );
}
export const SizeLegend = ({ sizeScale, values }) => {
  return (
    <g>
        {values.map((value, i) => (
            <g key={value} transform={`translate(20, ${i * 50})`}>
                <circle r={sizeScale(value)} fill="#999999" stroke="none" opacity ={0.7} />
                <text x={35} y={5} fontSize={10}>
                    {value / 1000000} million
                    </text>
            </g>
      ))}
    </g>
  );
};

export const ColorLegend = ({ colorScale }) => {
  return (
    <g>
      {colorScale.domain().map((continent, i) => (
        <g key={continent} transform={`translate(${i * 100}, 0)`}>
          <circle r={6} fill={colorScale(continent)} fillOpacity={0.7} />
          <text x={12} y={4} fontSize={12}>
            {continent}
          </text>
        </g>
      ))}
    </g>
  );
};
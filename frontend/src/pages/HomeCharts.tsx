import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type MachineStateChartDatum = {
  key: string;
  label: string;
  minutes: number;
  color: string;
};

type AlarmTrendDatum = {
  hour: string;
  logs: number;
};

export function MachineStateDonutChart({
  data,
  activeIndex,
  onSliceChange,
  height = 240,
}: {
  data: MachineStateChartDatum[];
  activeIndex: number;
  onSliceChange: (index: number) => void;
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="minutes"
          nameKey="label"
          innerRadius={62}
          outerRadius={92}
          paddingAngle={3}
          activeIndex={activeIndex}
          activeShape={renderActiveShape}
          onMouseEnter={(_, index) => onSliceChange(index)}
          onClick={(_, index) => onSliceChange(index)}
        >
          {data.map((entry) => (
            <Cell
              key={entry.key}
              fill={entry.color}
              stroke="var(--ui-card-panel)"
              strokeWidth={3}
            />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

function renderActiveShape(props: {
  cx?: number;
  cy?: number;
  innerRadius?: number;
  outerRadius?: number;
  startAngle?: number;
  endAngle?: number;
  fill?: string;
}) {
  const {
    cx = 0,
    cy = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle = 0,
    endAngle = 0,
    fill = "var(--button-bg)",
  } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={6}
      />
    </g>
  );
}

export function AlarmTrendBarChart({
  data,
  barSize = 38,
}: {
  data: AlarmTrendDatum[];
  barSize?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid
          stroke="var(--ui-chart-grid)"
          strokeDasharray="4 4"
          vertical={false}
        />
        <XAxis
          dataKey="hour"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "var(--ui-text-muted)", fontSize: 12 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          tick={{ fill: "var(--ui-text-muted)", fontSize: 12 }}
        />
        <Tooltip
          cursor={{ fill: "var(--ui-chart-hover)" }}
          content={<ChartTooltip suffix="logs" />}
        />
        <Bar
          dataKey="logs"
          radius={[14, 14, 0, 0]}
          fill="var(--chart-alarm)"
          maxBarSize={barSize}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

function ChartTooltip({
  active,
  payload,
  label,
  suffix,
}: {
  active?: boolean;
  payload?: Array<{
    color?: string;
    name?: string | number;
    value?: string | number;
    payload?: {
      label?: string;
    };
  }>;
  label?: string | number;
  suffix: string;
}) {
  if (!active || !payload?.length) return null;

  const item = payload[0];
  const color = typeof item.color === "string" ? item.color : "var(--button-bg)";
  const value = item.value ?? 0;
  const title =
    typeof item.name === "string" && item.name.length > 0
      ? item.name
      : typeof label === "string"
        ? label
        : "Details";

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-title">
        <span className="chart-tooltip-dot" style={{ backgroundColor: color }} />
        {title}
      </div>
      <div className="chart-tooltip-value">
        {String(value)} {suffix}
      </div>
    </div>
  );
}

export default function HomeCharts(
  props:
    | {
        type: "donut";
        data: MachineStateChartDatum[];
        activeIndex: number;
        onSliceChange: (index: number) => void;
        height?: number;
      }
    | {
        type: "bar";
        data: AlarmTrendDatum[];
        barSize?: number;
      },
) {
  if (props.type === "donut") {
    return (
      <MachineStateDonutChart
        data={props.data}
        activeIndex={props.activeIndex}
        onSliceChange={props.onSliceChange}
        height={props.height}
      />
    );
  }

  return <AlarmTrendBarChart data={props.data} barSize={props.barSize} />;
}

import { ExpandMore, VisibilityOff, Refresh } from "@mui/icons-material";
import {
  Accordion,
  AccordionActions,
  AccordionDetails,
  AccordionSummary,
  Button,
} from "@mui/material";
import { FC } from "react";
import dynamic from "next/dynamic";
import { Data } from "plotly.js";
import { CurrentFlow } from "./currentFlow";
import { RiverInfo } from "../../gauges";
import { getEmoji } from "../plotLayout";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

interface IProps {
  gauge: RiverInfo;
  observedX: string[];
  observedY: number[];
  forecastedX?: string[];
  forecastedY?: number[];
  toggleGauge?: () => void;
  refreshData?: () => void;
  isLoading?: boolean;
  isError?: boolean;
}

export const CardLayout: FC<IProps> = ({
  gauge,
  observedX,
  observedY,
  forecastedX,
  forecastedY,
  toggleGauge,
  refreshData,
  isLoading = false,
  isError = false,
}) => {
  const data: Data[] = [
    {
      x: observedX,
      y: observedY,
      type: "scatter",
      hoverinfo: "x+y",
      mode: "lines",
      marker: { color: "rgba(54, 73, 245, 0.7)" },
    },
  ];

  if (
    forecastedX &&
    forecastedX.length > 0 &&
    forecastedY &&
    forecastedY.length > 0
  ) {
    data.push({
      x: forecastedX,
      y: forecastedY,
      hoverinfo: "x+y",
      type: "scatter",
      mode: "lines",
      marker: { color: "rgba(221, 54, 245, 0.7)" },
    });
    data.push({
      x: [observedX[observedX.length - 1], observedX[observedX.length - 1]],
      y: [0, Math.max(...forecastedY)],
      type: "scatter",
      mode: "lines",
      line: {
        shape: "spline",
        width: 4,
      },
      hoverinfo: "skip",
      marker: {
        color: "rgba(113, 217, 140, 0.41)",
      },
    });
  }
  return (
    <Accordion
      defaultExpanded={window.innerWidth > 900 || toggleGauge == null}
      style={{ margin: 0, minWidth: 320 }}
    >
      <AccordionSummary
        expandIcon={<ExpandMore />}
        aria-controls="panel1-content"
        id="panel1-header"
      >
        <div>
          {isLoading ? (
            "❓ Loading ..."
          ) : (
            <>
              {isError
                ? "❌"
                : getEmoji(
                    observedY[observedY.length - 1],
                    forecastedY || null,
                    gauge.min,
                    gauge.max,
                  )}{" "}
              {gauge.name}
            </>
          )}
        </div>
      </AccordionSummary>
      <AccordionDetails style={{ position: "relative" }}>
        <Plot
          data={data}
          config={{ displayModeBar: false }}
          layout={{
            font: { color: "grey" },
            paper_bgcolor: "#283439",
            plot_bgcolor: "#283439",
            showlegend: false,
            margin: { t: 25, r: 15, l: 40, b: 35 },
            width: 300,
            height: 250,
            xaxis: {
              // Without data (while loading), Plotly would guess a linear axis
              // and reject the date tickformatstops below.
              type: "date",
              hoverformat: "%m/%d %H:%M",
              nticks: 5,
              tickformatstops: [
                {
                  dtickrange: [null, 8640000], // Less than 1 day in ms
                  value: "%H:%M"
                },
                {
                  dtickrange: [8640000, null], // 1 day or more
                  value: "%m/%d"
                }
              ],
            },
            yaxis: {
              gridcolor: "grey",
              tickformat: gauge.useGaugeHeight ? ".2f" : ".0f",
            },
          }}
        />
        {observedY && observedY.length > 0 && (
          <CurrentFlow
            observedDate={observedX[observedX.length - 1]}
            observedValue={observedY[observedY.length - 1]}
            gauge={gauge}
          />
        )}
      </AccordionDetails>
      <AccordionActions>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div>
            {toggleGauge != null && (
              <Button onClick={toggleGauge} color="secondary">
                <VisibilityOff />
              </Button>
            )}
            <Button
              color="secondary"
              onClick={() => window.open(gauge.awLink, "_blank")}
            >
              <b>AW</b>
            </Button>
          </div>
          <Button onClick={refreshData}>
            <Refresh />
          </Button>
        </div>
      </AccordionActions>
    </Accordion>
  );
};

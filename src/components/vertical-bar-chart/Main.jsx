import { Chart } from "@/base-components";
import { colors } from "@/utils";
import PropTypes from "prop-types";
import { useRecoilValue } from "recoil";
import { colorScheme as colorSchemeStore } from "@/stores/color-scheme";
import { darkMode as darkModeStore } from "@/stores/dark-mode";
import { useMemo } from "react";

function Main(props) {
  const darkMode = useRecoilValue(darkModeStore);
  const colorScheme = useRecoilValue(colorSchemeStore);

  const gelombang = props.dataGelombang.map((data) => `Gelombang ${data.str_kd_group_gel}`);
  const jmlMahasiswa = props.dataGelombang.map((data) => data.jml_mahasiswa);
  const jmlAplikan = props.dataGelombang.map((data) => data.jumlah_aplikan);
  const jmlCama = props.dataGelombang.map((data) => data.jumlah_cama);


  const data = useMemo(() => {
    return {
      labels: gelombang,
      datasets: [
        {
          label: "Aplikan",
          barPercentage: 20,
          barThickness: 10,
          maxBarThickness: 30,
          minBarLength: 2,
          data: jmlAplikan,
          backgroundColor: colorScheme ? colors.warning() : "",
        },
        {
          label: "Cama",
          barPercentage: 20,
          barThickness: 10,
          maxBarThickness: 30,
          minBarLength: 2,
          data: jmlCama,
          backgroundColor: colorScheme ? colors.success() : "",
        },
        {
          label: "Mahasiswa",
          barPercentage: 20,
          barThickness: 10,
          maxBarThickness: 30,
          minBarLength: 2,
          data: jmlMahasiswa,
          backgroundColor: colorScheme ? colors.primary() : "",
        },
      ],
    };
  });

  const options = useMemo(() => {
    return {
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: colors.slate["500"](0.8),
          },
        },
      },
      scales: {
        x: {
          ticks: {
            font: {
              size: 12,
            },
            color: colors.slate["500"](0.8),
          },
          grid: {
            display: false,
            drawBorder: false,
          },
        },
        y: {
          ticks: {
            font: {
              size: 12,
            },
            color: colors.slate["500"](0.8),
            callback: function (value) {
              return "" + value;
            },
          },
          grid: {
            color: darkMode ? colors.slate["500"](0.3) : colors.slate["300"](),
            borderDash: [2, 2],
            drawBorder: false,
          },
        },
      },
    };
  });

  return (
    <Chart
      type="bar"
      width={props.width}
      height={props.height}
      data={data}
      options={options}
      className={props.className}
    />
  );
}

Main.propTypes = {
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  className: PropTypes.string,
};

Main.defaultProps = {
  width: "auto",
  height: "auto",
  className: "",
};

export default Main;
